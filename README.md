# Force Finder

![Force Finder Cover](./public/forcefinder.png)

**Your gateway to the Star Wars universe** 🌌

Force Finder is a modern, interactive web application that lets you explore the vast Star Wars universe through comprehensive data about films, characters, planets, species, starships, and vehicles. Built with Next.js and powered by the Star Wars API (SWAPI), it provides an immersive experience for fans and newcomers alike.

## ✨ Features

- **🎬 Films**: Browse all Star Wars movies with detailed information
- **👥 Characters**: Meet heroes, villains, and everyone in between
- **🪐 Planets**: Travel to iconic worlds across the galaxy
- **👽 Species**: Discover the many species that inhabit the Star Wars universe
- **🚀 Starships**: Explore the ships that made the Kessel Run
- **🏎️ Vehicles**: From speeders to massive land cruisers
- **🤖 AI Chat**: Interactive Star Wars knowledge companion powered by AI
- **🌙 Dark/Light Mode**: Toggle between themes for optimal viewing
- **📱 Responsive Design**: Seamless experience across all devices
- **✨ Beautiful UI**: Modern interface with animated elements and smooth transitions

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with React 19
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/) with custom components
- **UI Components**: [Radix UI](https://www.radix-ui.com/) primitives
- **AI Integration**: Vercel AI SDK for chat functionality
- **API**: [SWAPI (Star Wars API)](https://swapi.dev/)
- **Typography**: Geist Sans & Geist Mono fonts
- **Animations**: Custom meteor and particle effects
- **Theme**: Next Themes for dark/light mode support

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd swapiapp
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

### Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint for code quality

## 📂 Project Structure

```
swapiapp/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── chat/              # AI chat page
│   ├── films/             # Films section
│   ├── people/            # Characters section
│   ├── planets/           # Planets section
│   ├── species/           # Species section
│   ├── starships/         # Starships section
│   ├── vehicles/          # Vehicles section
│   └── layout.tsx         # Root layout with metadata
├── components/            # Reusable components
│   ├── ai-elements/       # AI chat components
│   ├── chat/              # Chat interface
│   ├── magicui/           # Animated UI elements
│   └── ui/                # Base UI components
├── lib/                   # Utility functions and config
├── public/                # Static assets
│   ├── images/            # Category images
│   └── forcefinder.png    # Logo and social preview
└── types/                 # TypeScript type definitions
```

## 🎯 Key Features Explained

### SWAPI Integration

The application fetches real-time data from the Star Wars API, providing:

- Comprehensive character information including physical attributes, affiliations, and appearances
- Detailed planetary data with climate, terrain, and population information
- Complete starship and vehicle specifications
- Full filmography with release dates and episode details

### AI-Powered Chat

Features an intelligent Star Wars knowledge companion that:

- Answers questions about the Star Wars universe
- Provides detailed explanations and trivia
- Maintains context throughout conversations
- Focuses exclusively on Star Wars content
- Helps users navigate and discover content

### Modern UI/UX

- Clean, card-based layout for easy browsing
- Smooth hover effects and transitions
- Particle animations for visual appeal
- Responsive grid layouts that adapt to screen size
- Optimized images with Next.js Image component

## 🌟 Usage

1. **Start Exploring**: Click "Start Exploring" on the homepage to browse films
2. **Navigate Categories**: Use the navigation menu to jump between different content types
3. **Detailed Views**: Click on any item to see detailed information
4. **AI Assistant**: Visit the chat page to ask questions about Star Wars
5. **Theme Toggle**: Switch between light and dark modes using the theme toggle

## 🔧 Configuration

### Environment Variables

The application uses default configurations but can be customized through:

- API endpoints in `lib/apiClient.ts`
- App configuration in `lib/appConfig.ts`
- Theme settings in `components/theme-provider.tsx`

### Customization

- Modify color schemes in `globals.css`
- Add new components in the `components/` directory
- Extend API functionality in `lib/apiClient.ts`
- Update metadata and SEO in `app/layout.tsx`

## 📱 Responsive Design

Force Finder is fully responsive and optimized for:

- **Desktop**: Full navigation and grid layouts
- **Tablet**: Adaptive grid with optimized spacing
- **Mobile**: Collapsible navigation and single-column layouts

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [SWAPI](https://swapi.dev/) for providing the comprehensive Star Wars API
- [Next.js](https://nextjs.org/) team for the amazing framework
- [Vercel](https://vercel.com/) for hosting and AI SDK
- [Radix UI](https://www.radix-ui.com/) for accessible component primitives
- The Star Wars universe created by George Lucas

---

**May the Force be with you!** ⚔️✨
