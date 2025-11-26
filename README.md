<div align="center">

# Atlas de Géomorphologie Littorale

Visualisation immersive des processus côtiers, budgets sédimentaires et retours d'expérience internationaux.

</div>

## ⚙️ Stack

- [Next.js 14](https://nextjs.org/) – App Router, composants serveur + client
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- Fonts optimisées avec `next/font`

## 🚀 Démarrage

```bash
npm install
npm run dev
```

Ouvrez ensuite [http://localhost:3000](http://localhost:3000).

### Scripts utiles

- `npm run dev` – serveur de développement
- `npm run build` – build de production
- `npm start` – serveur Next.js en mode production
- `npm run lint` – vérification ESLint/Tailwind

## 🌊 Contenu

- **Hero interactif** présentant les indicateurs morphodynamiques clés.
- **Processus littoraux** : onglets dynamiques décrivant érosion, transit et accrétion.
- **Thématiques d'analyse** : grilles synthétiques sur morphodynamique, estuaires, gestion intégrée.
- **Budget sédimentaire** : visualisation des flux annuels de matière.
- **Études de cas** : retours d'expérience Mont-Saint-Michel, Bijagos, Mékong.
- **Protocole de terrain** : arsenal méthodologique pour instrumenter les marges côtières.
- **Ressources** : liens vers guides, logiciels et observatoires spécialisés.

L'ensemble des textes est rédigé en français pour un public d'étudiants, de chercheurs et de gestionnaires.

## 📦 Déploiement

Le projet est prêt pour un déploiement sur [Vercel](https://vercel.com/). Une fois la build locale validée :

```bash
npm run build
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-76103d23
```

## 📝 Licence

Projet sous licence MIT. Utilisation libre avec attribution.
