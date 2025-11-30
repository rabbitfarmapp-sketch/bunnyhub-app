# 🗺️ ROADMAP BUNNYHUB - SUPABASE MIGRATION
**Objectif : Application Production-Ready avec Supabase Backend**

---

## 📋 PHASE 0 : SETUP SUPABASE (Semaine 1)

### Jour 1-2 : Configuration Projet Supabase

#### ✅ Tâche 1.1 : Créer Projet Supabase
```bash
# 1. Aller sur https://supabase.com
# 2. Créer nouveau projet : "bunnyhub-prod"
# 3. Région : Europe (West) ou proche géographiquement
# 4. Noter : PROJECT_URL, ANON_KEY, SERVICE_ROLE_KEY
```

#### ✅ Tâche 1.2 : Installer Dépendances
```bash
npm install @supabase/supabase-js
npm install react-native-url-polyfill
npm install @react-native-async-storage/async-storage  # Déjà fait
```

#### ✅ Tâche 1.3 : Créer Client Supabase
**Fichier : `lib/supabase.ts`**
```typescript
import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
```

#### ✅ Tâche 1.4 : Variables Environnement
**Fichier : `.env`**
```bash
EXPO_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Fichier : `app.json`** (ajouter)
```json
{
  "expo": {
    "extra": {
      "supabaseUrl": process.env.EXPO_PUBLIC_SUPABASE_URL,
      "supabaseAnonKey": process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY
    }
  }
}
```

---

### Jour 3-5 : Schema Base de Données

#### ✅ Tâche 2.1 : Créer Tables SQL
**Dans Supabase SQL Editor, exécuter :**

```sql
-- =============================================
-- USERS & AUTH
-- =============================================
-- Table profiles (extension de auth.users)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  farm_name TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- Trigger pour créer profile automatiquement
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- =============================================
-- RABBITS
-- =============================================
CREATE TABLE rabbits (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  tag_number TEXT,
  breed TEXT NOT NULL,
  gender TEXT CHECK (gender IN ('male', 'female')) NOT NULL,
  birth_date DATE,
  color TEXT,
  weight_kg DECIMAL(5,2),
  status TEXT CHECK (status IN ('active', 'sold', 'deceased', 'quarantine')) DEFAULT 'active',
  status_color TEXT DEFAULT '#4CAF50',
  acquisition_date DATE DEFAULT CURRENT_DATE,
  notes TEXT,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index pour performance
CREATE INDEX rabbits_user_id_idx ON rabbits(user_id);
CREATE INDEX rabbits_status_idx ON rabbits(status);

-- RLS
ALTER TABLE rabbits ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own rabbits" ON rabbits
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own rabbits" ON rabbits
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own rabbits" ON rabbits
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own rabbits" ON rabbits
  FOR DELETE USING (auth.uid() = user_id);

-- =============================================
-- HEALTH EVENTS
-- =============================================
CREATE TABLE health_events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  rabbit_id UUID REFERENCES rabbits(id) ON DELETE CASCADE NOT NULL,
  event_type TEXT CHECK (event_type IN ('note', 'treatment', 'vaccination', 'weight')) NOT NULL,
  title TEXT NOT NULL,
  date DATE DEFAULT CURRENT_DATE NOT NULL,
  notes TEXT,
  -- Fields spécifiques treatment
  dosage TEXT,
  dosage_unit TEXT,
  duration INTEGER,
  duration_unit TEXT,
  administered_by TEXT,
  -- Fields spécifiques weight
  weight_value DECIMAL(5,2),
  weight_unit TEXT DEFAULT 'kg',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX health_events_rabbit_id_idx ON health_events(rabbit_id);
CREATE INDEX health_events_user_id_idx ON health_events(user_id);
CREATE INDEX health_events_date_idx ON health_events(date DESC);

ALTER TABLE health_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own health events" ON health_events
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own health events" ON health_events
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own health events" ON health_events
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own health events" ON health_events
  FOR DELETE USING (auth.uid() = user_id);

-- =============================================
-- LITTERS (Portées)
-- =============================================
CREATE TABLE litters (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  doe_id UUID REFERENCES rabbits(id) ON DELETE CASCADE NOT NULL,
  buck_id UUID REFERENCES rabbits(id) ON DELETE CASCADE NOT NULL,
  breeding_date DATE NOT NULL,
  kindling_date DATE,
  expected_kindling_date DATE GENERATED ALWAYS AS (breeding_date + INTERVAL '31 days') STORED,
  kits_born INTEGER DEFAULT 0,
  kits_alive INTEGER DEFAULT 0,
  kits_weaned INTEGER DEFAULT 0,
  weaning_date DATE,
  status TEXT CHECK (status IN ('pregnant', 'kindled', 'weaned', 'failed')) DEFAULT 'pregnant',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX litters_user_id_idx ON litters(user_id);
CREATE INDEX litters_doe_id_idx ON litters(doe_id);
CREATE INDEX litters_buck_id_idx ON litters(buck_id);

ALTER TABLE litters ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own litters" ON litters
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own litters" ON litters
  FOR ALL USING (auth.uid() = user_id);

-- =============================================
-- WEIGHT TRACKING (historique poids)
-- =============================================
CREATE TABLE weight_records (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  rabbit_id UUID REFERENCES rabbits(id) ON DELETE CASCADE NOT NULL,
  weight_kg DECIMAL(5,2) NOT NULL,
  date DATE DEFAULT CURRENT_DATE NOT NULL,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX weight_records_rabbit_id_idx ON weight_records(rabbit_id, date DESC);

ALTER TABLE weight_records ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own weight records" ON weight_records
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own weight records" ON weight_records
  FOR ALL USING (auth.uid() = user_id);

-- =============================================
-- NOTIFICATIONS
-- =============================================
CREATE TABLE notifications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  type TEXT CHECK (type IN ('urgent', 'normal', 'gamification')) NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  icon TEXT,
  read BOOLEAN DEFAULT FALSE,
  snoozed_until TIMESTAMPTZ,
  related_rabbit_id UUID REFERENCES rabbits(id) ON DELETE SET NULL,
  related_litter_id UUID REFERENCES litters(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX notifications_user_id_idx ON notifications(user_id, created_at DESC);
CREATE INDEX notifications_read_idx ON notifications(read);

ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own notifications" ON notifications
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update own notifications" ON notifications
  FOR UPDATE USING (auth.uid() = user_id);

-- =============================================
-- BREEDS (Races personnalisables)
-- =============================================
CREATE TABLE breeds (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  name TEXT UNIQUE NOT NULL,
  is_system BOOLEAN DEFAULT FALSE, -- races par défaut
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Races par défaut (visibles par tous)
INSERT INTO breeds (name, is_system, description) VALUES
  ('New Zealand White', TRUE, 'Popular meat rabbit breed'),
  ('Californian', TRUE, 'Meat and show breed with distinctive markings'),
  ('Flemish Giant', TRUE, 'Largest rabbit breed'),
  ('Rex', TRUE, 'Known for velvety fur'),
  ('Holland Lop', TRUE, 'Small lop-eared breed'),
  ('Mini Lop', TRUE, 'Medium-sized lop breed'),
  ('Lionhead', TRUE, 'Distinctive mane around head'),
  ('Netherland Dwarf', TRUE, 'Smallest breed'),
  ('Angora', TRUE, 'Long-haired wool breed'),
  ('Dutch', TRUE, 'Distinctive color pattern');

ALTER TABLE breeds ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Everyone can view system breeds" ON breeds
  FOR SELECT USING (is_system = TRUE);

CREATE POLICY "Users can view own custom breeds" ON breeds
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own custom breeds" ON breeds
  FOR ALL USING (auth.uid() = user_id);

-- =============================================
-- FUNCTIONS UTILES
-- =============================================

-- Fonction pour mettre à jour updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Appliquer triggers updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_rabbits_updated_at BEFORE UPDATE ON rabbits
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_health_events_updated_at BEFORE UPDATE ON health_events
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_litters_updated_at BEFORE UPDATE ON litters
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Vue pour stats rapides
CREATE OR REPLACE VIEW user_stats AS
SELECT 
  user_id,
  COUNT(DISTINCT id) as total_rabbits,
  COUNT(DISTINCT CASE WHEN status = 'active' THEN id END) as active_rabbits,
  COUNT(DISTINCT CASE WHEN gender = 'female' THEN id END) as total_does,
  COUNT(DISTINCT CASE WHEN gender = 'male' THEN id END) as total_bucks
FROM rabbits
GROUP BY user_id;
```

#### ✅ Tâche 2.2 : Activer Storage pour Photos
**Dans Supabase Dashboard → Storage :**
1. Créer bucket `rabbit-photos`
2. Activer public access
3. Policies :
```sql
-- Tout le monde peut voir
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
USING (bucket_id = 'rabbit-photos');

-- Seul owner peut upload
CREATE POLICY "Users upload own photos"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'rabbit-photos' AND auth.uid()::text = (storage.foldername(name))[1]);
```

---

## 📋 PHASE 1 : AUTHENTIFICATION (Semaine 2)

### Jour 1-2 : Auth Context

#### ✅ Tâche 3.1 : Créer Auth Context
**Fichier : `contexts/auth-context.tsx`**
```typescript
import { createContext, useContext, useEffect, useState } from 'react';
import { Session, User } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, fullName: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check session au démarrage
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Écouter changements auth
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  };

  const signUp = async (email: string, password: string, fullName: string) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
      },
    });
    if (error) throw error;
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  };

  return (
    <AuthContext.Provider value={{ user, session, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be within AuthProvider');
  return ctx;
};
```

#### ✅ Tâche 3.2 : Intégrer dans _layout.tsx
```typescript
// app/_layout.tsx
import { AuthProvider } from '@/contexts/auth-context';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AuthProvider>
        <ThemeProvider>
          <OnboardingProvider>
            <RootLayoutContent />
          </OnboardingProvider>
        </ThemeProvider>
      </AuthProvider>
    </GestureHandlerRootView>
  );
}
```

### Jour 3-4 : Écrans Auth Réels

#### ✅ Tâche 3.3 : Login Fonctionnel
**Modifier : `app/login.tsx`**
```typescript
import { useAuth } from '@/contexts/auth-context';

export default function LoginScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }
    
    setLoading(true);
    try {
      await signIn(email, password);
      router.replace('/(tabs)');
    } catch (error: any) {
      Alert.alert('Login Failed', error.message);
    } finally {
      setLoading(false);
    }
  };

  // ... reste du code
}
```

#### ✅ Tâche 3.4 : SignUp Fonctionnel
**Modifier : `app/signup.tsx`**
```typescript
const handleSignUp = async () => {
  if (!name || !email || !password) {
    Alert.alert('Error', 'Please fill all fields');
    return;
  }
  
  if (password !== confirmPassword) {
    Alert.alert('Error', 'Passwords do not match');
    return;
  }

  setLoading(true);
  try {
    await signUp(email, password, name);
    Alert.alert('Success', 'Check your email to verify account');
    router.push('/login');
  } catch (error: any) {
    Alert.alert('Signup Failed', error.message);
  } finally {
    setLoading(false);
  }
};
```

#### ✅ Tâche 3.5 : Protected Routes
**Créer : `components/protected-route.tsx`**
```typescript
import { useAuth } from '@/contexts/auth-context';
import { Redirect } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/login" />;
  }

  return <>{children}</>;
}
```

**Appliquer dans `app/(tabs)/_layout.tsx`:**
```typescript
import { ProtectedRoute } from '@/components/protected-route';

export default function TabLayout() {
  return (
    <ProtectedRoute>
      <Tabs>{/* ... tabs */}</Tabs>
    </ProtectedRoute>
  );
}
```

---

## 📋 PHASE 2 : MIGRATION DONNÉES (Semaine 3-4)

### Jour 1-3 : CRUD Rabbits

#### ✅ Tâche 4.1 : Types TypeScript
**Créer : `types/database.types.ts`**
```typescript
export type Database = {
  public: {
    Tables: {
      rabbits: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          tag_number: string | null;
          breed: string;
          gender: 'male' | 'female';
          birth_date: string | null;
          color: string | null;
          weight_kg: number | null;
          status: 'active' | 'sold' | 'deceased' | 'quarantine';
          status_color: string;
          acquisition_date: string;
          notes: string | null;
          image_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Row, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Insert>;
      };
      // ... autres tables
    };
  };
};
```

#### ✅ Tâche 4.2 : Rabbits Store (Zustand)
**Créer : `stores/rabbits-store.ts`**
```typescript
import create from 'zustand';
import { supabase } from '@/lib/supabase';
import { Database } from '@/types/database.types';

type Rabbit = Database['public']['Tables']['rabbits']['Row'];

interface RabbitsStore {
  rabbits: Rabbit[];
  loading: boolean;
  fetchRabbits: () => Promise<void>;
  addRabbit: (rabbit: Omit<Rabbit, 'id' | 'user_id' | 'created_at' | 'updated_at'>) => Promise<void>;
  updateRabbit: (id: string, updates: Partial<Rabbit>) => Promise<void>;
  deleteRabbit: (id: string) => Promise<void>;
}

export const useRabbitsStore = create<RabbitsStore>((set, get) => ({
  rabbits: [],
  loading: false,

  fetchRabbits: async () => {
    set({ loading: true });
    const { data, error } = await supabase
      .from('rabbits')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching rabbits:', error);
      set({ loading: false });
      return;
    }

    set({ rabbits: data || [], loading: false });
  },

  addRabbit: async (rabbit) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

    const { data, error } = await supabase
      .from('rabbits')
      .insert([{ ...rabbit, user_id: user.id }])
      .select()
      .single();

    if (error) throw error;
    
    set((state) => ({ rabbits: [data, ...state.rabbits] }));
  },

  updateRabbit: async (id, updates) => {
    const { error } = await supabase
      .from('rabbits')
      .update(updates)
      .eq('id', id);

    if (error) throw error;

    set((state) => ({
      rabbits: state.rabbits.map((r) => (r.id === id ? { ...r, ...updates } : r)),
    }));
  },

  deleteRabbit: async (id) => {
    const { error } = await supabase.from('rabbits').delete().eq('id', id);
    if (error) throw error;

    set((state) => ({
      rabbits: state.rabbits.filter((r) => r.id !== id),
    }));
  },
}));
```

#### ✅ Tâche 4.3 : Utiliser dans Explore
**Modifier : `app/(tabs)/explore.tsx`**
```typescript
import { useRabbitsStore } from '@/stores/rabbits-store';

export default function MyRabbitsScreen() {
  const { rabbits, loading, fetchRabbits } = useRabbitsStore();
  const { isDark } = useTheme();

  useEffect(() => {
    fetchRabbits();
  }, []);

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#4cae4f" />
      </View>
    );
  }

  // ... reste avec rabbits depuis store
}
```

### Jour 4-7 : Health Events + Litters

#### ✅ Tâche 4.4 : Health Events Store
**Créer : `stores/health-events-store.ts`** (même pattern)

#### ✅ Tâche 4.5 : Litters Store
**Créer : `stores/litters-store.ts`** (même pattern)

#### ✅ Tâche 4.6 : Connecter Log Screens
```typescript
// log-treatment.tsx
const handleSubmit = async () => {
  try {
    await useHealthEventsStore.getState().addHealthEvent({
      rabbit_id: selectedRabbit,
      event_type: 'treatment',
      title: treatmentName,
      date: date,
      dosage,
      // ...
    });
    router.back();
  } catch (error) {
    Alert.alert('Error', 'Failed to log treatment');
  }
};
```

---

## 📋 PHASE 3 : UPLOAD PHOTOS (Semaine 5)

### Jour 1-2 : Image Picker

#### ✅ Tâche 5.1 : Installer Expo Image Picker
```bash
npx expo install expo-image-picker
```

#### ✅ Tâche 5.2 : Upload Helper
**Créer : `lib/storage.ts`**
```typescript
import * as ImagePicker from 'expo-image-picker';
import { supabase } from './supabase';
import { decode } from 'base64-arraybuffer';

export async function pickAndUploadImage(userId: string, rabbitId: string): Promise<string | null> {
  // Demander permission
  const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (status !== 'granted') {
    alert('Permission to access photos is required!');
    return null;
  }

  // Pick image
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.7,
  });

  if (result.canceled) return null;

  const image = result.assets[0];
  const fileExt = image.uri.split('.').pop();
  const fileName = `${userId}/${rabbitId}-${Date.now()}.${fileExt}`;

  // Convert to blob
  const response = await fetch(image.uri);
  const blob = await response.blob();
  const arrayBuffer = await new Response(blob).arrayBuffer();

  // Upload to Supabase Storage
  const { data, error } = await supabase.storage
    .from('rabbit-photos')
    .upload(fileName, arrayBuffer, {
      contentType: image.type || 'image/jpeg',
    });

  if (error) throw error;

  // Get public URL
  const { data: { publicUrl } } = supabase.storage
    .from('rabbit-photos')
    .getPublicUrl(data.path);

  return publicUrl;
}
```

#### ✅ Tâche 5.3 : Intégrer dans Add Rabbit
```typescript
// app/(tabs)/add.tsx
const [uploading, setUploading] = useState(false);

const handleUploadPhoto = async () => {
  setUploading(true);
  try {
    const url = await pickAndUploadImage(user!.id, 'temp-' + Date.now());
    if (url) {
      setRabbitImage(url);
    }
  } catch (error) {
    Alert.alert('Upload failed', error.message);
  } finally {
    setUploading(false);
  }
};
```

---

## 📋 PHASE 4 : NOTIFICATIONS PUSH (Semaine 6)

### Jour 1-3 : Expo Notifications

#### ✅ Tâche 6.1 : Installer
```bash
npx expo install expo-notifications
npx expo install expo-device
npx expo install expo-constants
```

#### ✅ Tâche 6.2 : Setup Notifications
**Créer : `lib/notifications.ts`**
```typescript
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export async function registerForPushNotifications() {
  let token;

  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    
    if (finalStatus !== 'granted') {
      alert('Failed to get push token for push notification!');
      return;
    }
    
    token = (await Notifications.getExpoPushTokenAsync({
      projectId: Constants.expoConfig?.extra?.eas?.projectId,
    })).data;
  }

  if (Platform.OS === 'android') {
    Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#4CAF50',
    });
  }

  return token;
}

export async function scheduleNotification(title: string, body: string, trigger: Date) {
  await Notifications.scheduleNotificationAsync({
    content: {
      title,
      body,
      data: { screen: 'notifications' },
    },
    trigger: {
      date: trigger,
    },
  });
}
```

#### ✅ Tâche 6.3 : Sauver Token dans Supabase
```sql
-- Ajouter colonne push_token à profiles
ALTER TABLE profiles ADD COLUMN push_token TEXT;
```

```typescript
// Dans AuthContext après login
const token = await registerForPushNotifications();
if (token) {
  await supabase
    .from('profiles')
    .update({ push_token: token })
    .eq('id', user.id);
}
```

#### ✅ Tâche 6.4 : Notifications Automatiques (Supabase Functions)
**Créer Edge Function pour notifs automatiques:**
```bash
supabase functions new send-notifications
```

**Fichier : `supabase/functions/send-notifications/index.ts`**
```typescript
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

serve(async (req) => {
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  );

  // Récupérer portées avec kindling dans 3 jours
  const threeDaysFromNow = new Date();
  threeDaysFromNow.setDate(threeDaysFromNow.getDate() + 3);

  const { data: litters } = await supabase
    .from('litters')
    .select('*, profiles(push_token)')
    .eq('status', 'pregnant')
    .lte('expected_kindling_date', threeDaysFromNow.toISOString());

  // Envoyer notifications Expo
  for (const litter of litters || []) {
    if (litter.profiles?.push_token) {
      await fetch('https://exp.host/--/api/v2/push/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: litter.profiles.push_token,
          title: '🐰 Kindling Alert!',
          body: `Expected kindling in 3 days`,
          data: { litterId: litter.id },
        }),
      });
    }
  }

  return new Response(JSON.stringify({ sent: litters?.length || 0 }), {
    headers: { 'Content-Type': 'application/json' },
  });
});
```

**Scheduler avec Supabase Cron:**
```sql
-- Dans Supabase Dashboard → Database → Cron
SELECT cron.schedule(
  'send-daily-notifications',
  '0 9 * * *', -- 9h chaque jour
  $$
  SELECT net.http_post(
    url := 'https://xxxxx.supabase.co/functions/v1/send-notifications',
    headers := '{"Authorization": "Bearer ' || current_setting('app.settings.service_role_key') || '"}'::jsonb
  );
  $$
);
```

---

## 📋 PHASE 5 : BACKUP/EXPORT (Semaine 7)

### Jour 1-2 : Export CSV

#### ✅ Tâche 7.1 : Installer
```bash
npm install react-native-csv
npm install react-native-share
npx expo install expo-file-system
```

#### ✅ Tâche 7.2 : Export Helper
**Créer : `lib/export.ts`**
```typescript
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { supabase } from './supabase';

export async function exportToCSV() {
  // Fetch toutes les données
  const { data: rabbits } = await supabase.from('rabbits').select('*');
  const { data: healthEvents } = await supabase.from('health_events').select('*');
  const { data: litters } = await supabase.from('litters').select('*');

  // Générer CSV
  const csvContent = [
    'RABBITS',
    'Name,Breed,Gender,Birth Date,Status',
    ...rabbits!.map(r => `${r.name},${r.breed},${r.gender},${r.birth_date},${r.status}`),
    '',
    'HEALTH EVENTS',
    'Rabbit ID,Type,Title,Date',
    ...healthEvents!.map(e => `${e.rabbit_id},${e.event_type},${e.title},${e.date}`),
  ].join('\n');

  // Sauver fichier
  const fileUri = FileSystem.documentDirectory + `bunnyhub_export_${Date.now()}.csv`;
  await FileSystem.writeAsStringAsync(fileUri, csvContent, { encoding: FileSystem.EncodingType.UTF8 });

  // Partager
  await Sharing.shareAsync(fileUri);
}
```

#### ✅ Tâche 7.3 : Connecter Settings
```typescript
// app/settings.tsx
const handleBackupData = async () => {
  setExporting(true);
  try {
    await exportToCSV();
    Alert.alert('Success', 'Data exported successfully!');
  } catch (error) {
    Alert.alert('Error', 'Failed to export data');
  } finally {
    setExporting(false);
  }
};
```

---

## 📋 PHASE 6 : TESTS & VALIDATION (Semaine 8)

### Jour 1-3 : Tests Unitaires

#### ✅ Tâche 8.1 : Setup Jest
```bash
npm install --save-dev jest @testing-library/react-native @testing-library/jest-native
```

**Fichier : `jest.config.js`**
```javascript
module.exports = {
  preset: 'jest-expo',
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@unimodules/.*|unimodules|sentry-expo|native-base|react-native-svg)'
  ],
  setupFilesAfterEnv: ['@testing-library/jest-native/extend-expect'],
};
```

#### ✅ Tâche 8.2 : Tests Critiques
**Créer : `__tests__/rabbits-store.test.ts`**
```typescript
import { useRabbitsStore } from '@/stores/rabbits-store';

describe('Rabbits Store', () => {
  test('fetches rabbits from Supabase', async () => {
    const store = useRabbitsStore.getState();
    await store.fetchRabbits();
    expect(store.rabbits.length).toBeGreaterThan(0);
  });

  test('adds rabbit successfully', async () => {
    const store = useRabbitsStore.getState();
    const initialCount = store.rabbits.length;
    
    await store.addRabbit({
      name: 'Test Rabbit',
      breed: 'Rex',
      gender: 'female',
      status: 'active',
      // ...
    });

    expect(store.rabbits.length).toBe(initialCount + 1);
  });
});
```

#### ✅ Tâche 8.3 : Validation Zod
```bash
npm install zod
```

**Créer : `lib/validation.ts`**
```typescript
import { z } from 'zod';

export const RabbitSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50),
  breed: z.string().min(1, 'Breed is required'),
  gender: z.enum(['male', 'female']),
  birth_date: z.date().max(new Date(), 'Birth date cannot be in future').optional(),
  weight_kg: z.number().positive('Weight must be positive').max(20).optional(),
});

export const TreatmentSchema = z.object({
  title: z.string().min(3),
  rabbit_id: z.string().uuid(),
  dosage: z.string().optional(),
  date: z.date().max(new Date()),
});

// Utiliser dans forms
try {
  const valid = RabbitSchema.parse(formData);
  await addRabbit(valid);
} catch (error) {
  if (error instanceof z.ZodError) {
    Alert.alert('Validation Error', error.errors[0].message);
  }
}
```

### Jour 4-5 : Tests E2E (Optionnel)

#### ✅ Tâche 8.4 : Detox Setup
```bash
npm install --save-dev detox
npx detox init
```

---

## 📋 PHASE 7 : OPTIMISATIONS (Semaine 9)

### Jour 1-2 : Performance

#### ✅ Tâche 9.1 : FlashList
```bash
npm install @shopify/flash-list
```

```typescript
// Remplacer FlatList par FlashList dans explore.tsx
import { FlashList } from '@shopify/flash-list';

<FlashList
  data={rabbits}
  renderItem={({ item }) => <RabbitCard rabbit={item} />}
  estimatedItemSize={120}
/>
```

#### ✅ Tâche 9.2 : React Query pour Cache
```bash
npm install @tanstack/react-query
```

```typescript
// Remplacer Zustand par React Query pour rabbits
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export function useRabbits() {
  return useQuery({
    queryKey: ['rabbits'],
    queryFn: async () => {
      const { data } = await supabase.from('rabbits').select('*');
      return data;
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

export function useAddRabbit() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (rabbit: NewRabbit) => {
      const { data } = await supabase.from('rabbits').insert([rabbit]).select().single();
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['rabbits'] });
    },
  });
}
```

#### ✅ Tâche 9.3 : Image Caching
```bash
npm install react-native-fast-image
```

```typescript
import FastImage from 'react-native-fast-image';

<FastImage
  source={{ uri: rabbit.image_url, priority: FastImage.priority.normal }}
  style={styles.rabbitImage}
  resizeMode={FastImage.resizeMode.cover}
/>
```

---

## 📋 PHASE 8 : PRODUCTION READY (Semaine 10)

### Jour 1-2 : Error Handling

#### ✅ Tâche 10.1 : Sentry
```bash
npx expo install @sentry/react-native
```

```typescript
// app/_layout.tsx
import * as Sentry from '@sentry/react-native';

Sentry.init({
  dsn: 'YOUR_SENTRY_DSN',
  enableInExpoDevelopment: true,
  debug: __DEV__,
});

function RootLayout() {
  return <Sentry.ErrorBoundary fallback={ErrorScreen}>
    {/* ... */}
  </Sentry.ErrorBoundary>;
}
```

#### ✅ Tâche 10.2 : Analytics
```bash
npx expo install expo-analytics
```

### Jour 3-5 : Build & Deploy

#### ✅ Tâche 10.3 : EAS Build
```bash
npm install -g eas-cli
eas login
eas build:configure
```

**Fichier : `eas.json`**
```json
{
  "build": {
    "production": {
      "env": {
        "EXPO_PUBLIC_SUPABASE_URL": "https://xxx.supabase.co",
        "EXPO_PUBLIC_SUPABASE_ANON_KEY": "xxx"
      }
    }
  },
  "submit": {
    "production": {}
  }
}
```

```bash
# Build Android
eas build --platform android --profile production

# Build iOS
eas build --platform ios --profile production

# Submit to stores
eas submit --platform android
eas submit --platform ios
```

---

## 📋 CHECKLIST FINAL

### Avant Production
- [ ] Toutes les tables créées dans Supabase
- [ ] Row Level Security activée sur toutes tables
- [ ] Auth fonctionnel (login/signup/logout)
- [ ] Tous les CRUD opérationnels (rabbits, health_events, litters)
- [ ] Upload photos fonctionnel
- [ ] Notifications push configurées
- [ ] Export CSV opérationnel
- [ ] Tests unitaires passent (>80% coverage)
- [ ] Dark mode fonctionne partout
- [ ] Pas de console.log/errors en prod
- [ ] Sentry configuré
- [ ] Variables env sécurisées
- [ ] Build EAS réussi (Android + iOS)

### Post-Launch
- [ ] Monitoring Sentry actif
- [ ] Analytics trackées
- [ ] Backup Supabase automatique configuré
- [ ] Support email configuré
- [ ] Landing page live
- [ ] App stores links actifs

---

## 🎯 MÉTRIQUES DE SUCCÈS

**Semaine 2** : Auth fonctionnel, users peuvent se connecter
**Semaine 4** : CRUD rabbits + health events complets
**Semaine 6** : Upload photos + notifications push
**Semaine 8** : Export + Tests passent
**Semaine 10** : App en production sur stores

---

## 📚 RESSOURCES

- [Supabase Docs](https://supabase.com/docs)
- [Expo Docs](https://docs.expo.dev)
- [React Query](https://tanstack.com/query/latest)
- [Zod Validation](https://zod.dev)
- [EAS Build](https://docs.expo.dev/build/introduction)

---

**PRÊT POUR DÉMARRER ?** 
Commence par Phase 0 Jour 1 : Créer projet Supabase 🚀
