import React, { useState, useEffect } from "react";
import {
  BookOpen,
  Code,
  Database,
  Cloud,
  GitBranch,
  Play,
  Download,
  ArrowRight,
} from "lucide-react";

const App = () => {
  const [activeSection, setActiveSection] = useState("react-basics");
  const [activeLesson, setActiveLesson] = useState(null);
  const [copiedCode, setCopiedCode] = useState(null);

  const copyToClipboard = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const sections = [
    {
      id: "react-basics",
      title: "React JS & JavaScript",
      icon: Code,
      lessons: [
        {
          id: "useState",
          title: "useState Hook",
          content: `
useState est un Hook React qui permet d'ajouter l'état local à un composant fonctionnel.

**Quand l'utiliser ?**
- Quand vous devez stocker des données qui changent au fil du temps
- Pour gérer l'état d'un formulaire
- Pour contrôler la visibilité d'éléments UI

**Syntaxe de base:**
const [état, setÉtat] = useState(valeurInitiale);

**Exemple pratique:**
const [count, setCount] = useState(0);
const [name, setName] = useState('');
const [isVisible, setIsVisible] = useState(true);

// Mise à jour de l'état
setCount(count + 1);
setName('Nouveau nom');
setIsVisible(!isVisible);
          `,
          code: `import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Compteur: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Incrémenter
      </button>
    </div>
  );
}`,
        },
        {
          id: "useEffect",
          title: "useEffect Hook",
          content: `
useEffect permet d'exécuter des effets de bord dans les composants fonctionnels.

**Quand l'utiliser ?**
- Pour les appels API (fetch, axios)
- Pour les abonnements (WebSockets, événements)
- Pour la manipulation du DOM
- Pour le nettoyage (clearTimeout, unsubscribe)

**Syntaxe:**
useEffect(() => {
  // Code à exécuter
  return () => {
    // Code de nettoyage (optionnel)
  };
}, [dépendances]);

**Exemples:**
// S'exécute à chaque rendu
useEffect(() => { console.log('Render'); });

// S'exécute une seule fois (montage)
useEffect(() => { fetchData(); }, []);

// S'exécute quand une variable change
useEffect(() => { updateTitle(title); }, [title]);
          `,
          code: `import React, { useState, useEffect } from 'react';

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch(\`/api/users/\${userId}\`);
        const userData = await response.json();
        setUser(userData);
      } catch (error) {
        console.error('Erreur:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchUser();
  }, [userId]);
  
  if (loading) return <div>Chargement...</div>;
  return <div>Bienvenue, {user?.name}!</div>;
}`,
        },
        {
          id: "syntax-fundamentals",
          title: "Syntaxe JavaScript/React",
          content: `
**Fonctions fléchées:**
const maFonction = (param) => { return param; };
const maFonction = param => param; // Version courte

**Gestion des événements:**
<button onClick={maFonction}>Click</button>
<input onChange={(e) => setValue(e.target.value)} />

**Symboles importants:**
- '' ou "" : Chaînes de caractères
- \`...\` : Template literals (permettent \${variable})
- [] : Tableaux, déstructuration
- {} : Objets, blocs de code
- \${} : Interpolation dans template literals

**Formulaires:**
<input 
  value={inputValue}
  onChange={(e) => setInputValue(e.target.value)}
/>
<form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
  {/* contenu */}
</form>

**Promesses & Async/Await:**
fetch(url)
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));

// OU avec async/await
try {
  const response = await fetch(url);
  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
}
          `,
          code: `// Exemple complet de formulaire
import React, { useState } from 'react';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        alert('Message envoyé!');
        setFormData({ name: '', email: '' });
      }
    } catch (error) {
      console.error('Erreur:', error);
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={formData.name}
        onChange={(e) => setFormData({
          ...formData,
          name: e.target.value
        })}
        placeholder="Nom"
      />
      <input
        type="email"
        value={formData.email}
        onChange={(e) => setFormData({
          ...formData,
          email: e.target.value
        })}
        placeholder="Email"
      />
      <button type="submit">Envoyer</button>
    </form>
  );
}`,
        },
        {
          id: "map-index",
          title: ".map() et index",
          content: `
**Méthode .map():**
Permet de transformer un tableau en une liste d'éléments JSX.

**Syntaxe:**
tableau.map((élément, index) => <JSX />)

**Points importants:**
- Toujours fournir une **key unique** à chaque élément
- L'index peut être utilisé comme key **seulement si** la liste ne change jamais
- Préférez utiliser un identifiant unique de vos données

**Mauvais exemple (avec index comme key):**
{items.map((item, index) => <div key={index}>{item}</div>)}

**Bon exemple (avec ID unique):**
{items.map(item => <div key={item.id}>{item.name}</div>)}

**Cas d'utilisation de l'index:**
- Lorsque vous affichez des données statiques (non modifiables)
- Pour des tableaux temporaires sans ID unique
          `,
          code: `import React from 'react';

function TodoList({ todos }) {
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id} className="border p-2 mb-2">
          <span>{todo.title}</span>
          <span>{todo.completed ? '✓' : '○'}</span>
        </li>
      ))}
    </ul>
  );
}

// Si vous n'avez pas d'ID unique:
function StaticList({ items }) {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index} className="p-2">
          {item}
        </li>
      ))}
    </ul>
  );
}`,
        },
      ],
    },
    {
      id: "supabase",
      title: "Supabase",
      icon: Database,
      lessons: [
        {
          id: "supabase-basics",
          title: "Introduction à Supabase",
          content: `
Supabase est une alternative open-source à Firebase qui fournit:
- Base de données PostgreSQL
- Authentification
- Stockage de fichiers
- Realtime (WebSockets)

**Installation:**
npm install @supabase/supabase-js

**Initialisation:**
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);
          `,
          code: `// Initialisation Supabase
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'YOUR_SUPABASE_URL';
const supabaseAnonKey = 'YOUR_SUPABASE_ANON_KEY';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);`,
        },
        {
          id: "supabase-crud",
          title: "CRUD avec Supabase",
          content: `
**SELECT (Lire):**
const { data, error } = await supabase
  .from('table_name')
  .select('*')
  .eq('column', 'value');

**INSERT (Créer):**
const { data, error } = await supabase
  .from('table_name')
  .insert([{ column: 'value' }]);

**UPDATE (Mettre à jour):**
const { data, error } = await supabase
  .from('table_name')
  .update({ column: 'new_value' })
  .eq('id', 1);

**DELETE (Supprimer):**
const { data, error } = await supabase
  .from('table_name')
  .delete()
  .eq('id', 1);

**Opérateurs utiles:**
- eq(): égal à
- neq(): différent de
- gt(): plus grand que
- lt(): plus petit que
- ilike(): recherche textuelle (insensible à la casse)
          `,
          code: `// Exemple complet CRUD
import { supabase } from './supabaseClient';

// Lire les données
const fetchUsers = async () => {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('active', true);
  return { data, error };
};

// Créer un utilisateur
const createUser = async (userData) => {
  const { data, error } = await supabase
    .from('users')
    .insert([userData]);
  return { data, error };
};

// Mettre à jour
const updateUser = async (id, updates) => {
  const { data, error } = await supabase
    .from('users')
    .update(updates)
    .eq('id', id);
  return { data, error };
};`,
        },
        {
          id: "supabase-auth",
          title: "Authentification Supabase",
          content: `
**Inscription:**
const { data, error } = await supabase.auth.signUp({
  email: 'user@example.com',
  password: 'password123'
});

**Connexion:**
const { data, error } = await supabase.auth.signInWithPassword({
  email: 'user@example.com',
  password: 'password123'
});

**Déconnexion:**
const { error } = await supabase.auth.signOut();

**Observer l'état d'authentification:**
const { data: { subscription } } = await supabase.auth.onAuthStateChange(
  (event, session) => {
    console.log('Auth state changed:', event, session);
  }
);

**Récupérer l'utilisateur courant:**
const { data: { user } } = await supabase.auth.getUser();
          `,
          code: `// Hook d'authentification personnalisé
import { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';

export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // Vérifier l'état initial
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
      setLoading(false);
    });
    
    // Observer les changements
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
      }
    );
    
    return () => {
      subscription.unsubscribe();
    };
  }, []);
  
  return { user, loading };
}`,
        },
        {
          id: "supabase-realtime",
          title: "Realtime avec Supabase",
          content: `
Supabase permet de s'abonner aux changements en temps réel sur votre base de données.

**Abonnement aux changements:**
const channel = supabase
  .channel('custom-all-channel')
  .on(
    'postgres_changes',
    { event: '*', schema: 'public', table: 'your_table' },
    (payload) => {
      console.log('Changement détecté:', payload);
      // Mettre à jour l'interface utilisateur
    }
  )
  .subscribe();

**Types d'événements:**
- '*': Tous les événements
- 'INSERT': Nouvelles lignes
- 'UPDATE': Mises à jour
- 'DELETE': Suppressions

**Filtrage avancé:**
.on('postgres_changes', {
  event: 'INSERT',
  schema: 'public',
  table: 'messages',
  filter: "user_id=eq.123"
})
          `,
          code: `// Exemple: Chat en temps réel
import { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';

function Chat() {
  const [messages, setMessages] = useState([]);
  
  useEffect(() => {
    // Charger les messages initiaux
    const loadMessages = async () => {
      const { data } = await supabase
        .from('messages')
        .select('*')
        .order('created_at', { ascending: true });
      setMessages(data || []);
    };
    
    loadMessages();
    
    // S'abonner aux nouveaux messages
    const channel = supabase
      .channel('chat-messages')
      .on(
        'postgres_changes',
        { 
          event: 'INSERT', 
          schema: 'public', 
          table: 'messages' 
        },
        (payload) => {
          setMessages(current => [...current, payload.new]);
        }
      )
      .subscribe();
    
    return () => {
      supabase.removeChannel(channel);
    };
  }, []);
  
  return (
    <div>
      {messages.map(msg => (
        <div key={msg.id}>{msg.content}</div>
      ))}
    </div>
  );
}`,
        },
      ],
    },
    {
      id: "deployment",
      title: "Déploiement & Concepts",
      icon: Cloud,
      lessons: [
        {
          id: "deployment-concepts",
          title: "Concepts de Déploiement",
          content: `
**Serveur:** Machine ou service qui héberge votre application et la rend accessible sur Internet.

**Cloud:** Infrastructure informatique virtualisée accessible via Internet (AWS, Google Cloud, Azure, Vercel, Netlify).

**Hébergeur:** Service qui fournit de l'espace serveur pour héberger des sites web (OVH, Hostinger, Vercel, Netlify).

**Déploiement:** Processus de mise en production de votre application pour qu'elle soit accessible aux utilisateurs.

**CI/CD (Continuous Integration/Continuous Deployment):**
- CI: Intégration continue (tests automatiques à chaque changement)
- CD: Déploiement continu (déploiement automatique après les tests)

**Environnements:**
- Développement: Votre machine locale
- Staging: Environnement de test identique à la production
- Production: Environnement accessible aux utilisateurs finaux
          `,
        },
        {
          id: "github-basics",
          title: "GitHub & Versioning",
          content: `
**Git:** Système de contrôle de version distribué.

**GitHub:** Plateforme d'hébergement de dépôts Git.

**Commandes essentielles:**
- git init: Initialiser un dépôt
- git add .: Ajouter tous les fichiers
- git commit -m "message": Créer un commit
- git push: Envoyer vers GitHub
- git pull: Récupérer les changements
- git clone: Cloner un dépôt existant

**Bonnes pratiques:**
- Écrire des messages de commit clairs et descriptifs
- Créer des branches pour les nouvelles fonctionnalités
- Faire des pull requests pour les revues de code
- Utiliser des .gitignore pour exclure les fichiers sensibles

**Workflow typique:**
1. git checkout -b nouvelle-fonctionnalite
2. Développer la fonctionnalité
3. git add . && git commit -m "Ajout fonctionnalité X"
4. git push origin nouvelle-fonctionnalite
5. Créer une Pull Request sur GitHub
6. Après revue, merger dans main
          `,
          code: `# .gitignore typique pour React
node_modules/
.env
build/
dist/
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*`,
        },
        {
          id: "deployment-process",
          title: "Processus de Déploiement",
          content: `
**Déploiement d'une application React:**

1. **Build de production:**
   npm run build
   (Crée un dossier 'build' optimisé)

2. **Choix de la plateforme:**
   - **Vercel:** Idéal pour Next.js et React
   - **Netlify:** Excellent pour les sites statiques
   - **Firebase Hosting:** Bon pour les applications avec backend Firebase
   - **AWS S3 + CloudFront:** Pour les grandes applications

3. **Configuration:**
   - Variables d'environnement (.env)
   - Domaine personnalisé
   - HTTPS (généralement automatique)
   - Redirections (fichier _redirects pour Netlify)

4. **Surveillance:**
   - Monitoring des erreurs (Sentry, LogRocket)
   - Analytics (Google Analytics, Plausible)
   - Performance (Lighthouse, Web Vitals)

**Déploiement continu avec GitHub:**
- Connectez votre dépôt GitHub à Vercel/Netlify
- Chaque push sur main déclenche un déploiement automatique
- Les Pull Requests génèrent des URLs de prévisualisation
          `,
        },
      ],
    },
  ];

  const currentSection = sections.find((s) => s.id === activeSection);
  const CodeBlock = ({ code, language = "jsx" }) => (
    <div className="relative mb-6">
      <div className="absolute top-2 right-2">
        <button
          onClick={() => copyToClipboard(code)}
          className="px-3 py-1 bg-gray-700 text-white text-sm rounded hover:bg-gray-600 transition-colors"
        >
          {copiedCode === code ? "Copié!" : "Copier"}
        </button>
      </div>
      <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
        <code>{code}</code>
      </pre>
    </div>
  );

  const LessonContent = ({ lesson }) => (
    <div className="space-y-6">
      <div className="prose prose-invert max-w-none">
        {lesson.content.split("\n\n").map((paragraph, i) => (
          <p key={i} className="text-gray-300 leading-relaxed">
            {paragraph.split("**").map((part, j) =>
              j % 2 === 0 ? (
                part
              ) : (
                <strong key={j} className="text-blue-400">
                  {part}
                </strong>
              )
            )}
          </p>
        ))}
      </div>
      {lesson.code && <CodeBlock code={lesson.code} />}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <BookOpen className="w-12 h-12 text-blue-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Cours Complet React & Supabase
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Apprenez React JS, JavaScript, Supabase, et les concepts de
            déploiement de manière structurée et pratique
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
              <h2 className="text-xl font-bold text-white mb-6">Sommaire</h2>
              <nav className="space-y-4">
                {sections.map((section) => {
                  const Icon = section.icon;
                  return (
                    <div key={section.id}>
                      <button
                        onClick={() => {
                          setActiveSection(section.id);
                          setActiveLesson(null);
                        }}
                        className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${
                          activeSection === section.id
                            ? "bg-blue-600 text-white"
                            : "text-gray-300 hover:bg-gray-700"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="font-medium">{section.title}</span>
                      </button>

                      {activeSection === section.id && (
                        <div className="mt-2 ml-4 space-y-2">
                          {section.lessons.map((lesson) => (
                            <button
                              key={lesson.id}
                              onClick={() => setActiveLesson(lesson.id)}
                              className={`w-full text-left p-2 rounded transition-colors text-sm ${
                                activeLesson === lesson.id
                                  ? "bg-blue-500/20 text-blue-300"
                                  : "text-gray-400 hover:text-gray-200"
                              }`}
                            >
                              • {lesson.title}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 min-h-96">
              {activeLesson ? (
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <Play className="w-6 h-6 text-blue-400" />
                    <h2 className="text-2xl font-bold text-white">
                      {
                        currentSection.lessons.find(
                          (l) => l.id === activeLesson
                        )?.title
                      }
                    </h2>
                  </div>
                  <LessonContent
                    lesson={currentSection.lessons.find(
                      (l) => l.id === activeLesson
                    )}
                  />
                </div>
              ) : (
                <div className="space-y-8">
                  <div className="text-center py-12">
                    <div className="w-24 h-24 bg-blue-600/20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <BookOpen className="w-12 h-12 text-blue-400" />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-4">
                      Bienvenue dans votre cours
                    </h2>
                    <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                      Sélectionnez une section dans le menu de gauche pour
                      commencer votre apprentissage. Chaque leçon contient des
                      explications détaillées et des exemples de code pratiques.
                    </p>
                  </div>

                  {/* Quick Stats */}
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-r from-blue-600/20 to-blue-700/20 p-6 rounded-xl border border-blue-500/30">
                      <h3 className="text-xl font-bold text-white mb-2">
                        40+ Concepts
                      </h3>
                      <p className="text-gray-300">
                        Couvrent React, JavaScript, et Supabase
                      </p>
                    </div>
                    <div className="bg-gradient-to-r from-green-600/20 to-green-700/20 p-6 rounded-xl border border-green-500/30">
                      <h3 className="text-xl font-bold text-white mb-2">
                        25+ Exemples
                      </h3>
                      <p className="text-gray-300">
                        Code prêt à copier et à utiliser
                      </p>
                    </div>
                    <div className="bg-gradient-to-r from-purple-600/20 to-purple-700/20 p-6 rounded-xl border border-purple-500/30">
                      <h3 className="text-xl font-bold text-white mb-2">
                        Débutant à Pro
                      </h3>
                      <p className="text-gray-300">
                        Progression structurée et progressive
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 pt-8 border-t border-gray-700">
          <p className="text-gray-400">
            🚀 Prêt à construire vos applications React avec Supabase ?
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;
