# Interactive Comments

A full-featured, modern commenting system built with React that supports nested replies, voting, editing, and deletion. Perfect for discussions, feedback sections, and community interactions.

## Screenshot

![](./src/assets/images/image.png)

## Features

- **Nested Comments & Replies** - Create unlimited levels of threaded discussions
- **Vote System** - Upvote and downvote comments with a persistent score tracker
- **Edit Comments** - Modify your own comments with inline editing
- **Delete Comments** - Remove your own comments and entire reply threads
- **Reply Mentions** - Auto-mention the user you're replying to
- **Responsive Design** - Optimized for mobile, tablet, and desktop screens
- **Auto-focus Replies** - Reply textarea automatically focuses for better UX
- **User Authentication** - Distinguish between current user and other commenters
- **Real-time Updates** - Instant state management with React hooks

## Tech Stack

- **React** - Modern UI library with hooks
- **Vite** - Lightning-fast build tool with HMR
- **Tailwind CSS** - Utility-first styling framework
- **React Icons** - Beautiful icon library
- **ESLint & Prettier** - Code quality and formatting

## Quick Start

### Prerequisites

- Node.js (v16+)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd interactive-comments

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open at `http://localhost:5173` with hot module reloading enabled.

## Key Components

### CommentSection

Manages all state for comments and provides handlers for voting, replying, editing, and deletion with recursive comment traversal.

### CommentThread

Recursively renders comments and their replies in a threaded format with visual indentation using left border styling.

### CommentCard

Displays individual comments with action buttons (vote, reply, edit, delete) and adapts to mobile/desktop layouts.

### AddCommentForm

Reusable form component for both top-level comments and nested replies with auto-focus support.

## Available Scripts

```bash
# Development server with hot reload
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## Customization

### Adding More Features

- Modify `src/data.js` to seed different comments
- Update `src/components/comments/` for layout changes
- Adjust Tailwind classes in component JSX for styling

### Styling

The project uses Tailwind CSS with a purple/pink color scheme. Customize colors by editing the `tailwind.config.js` or modifying class names directly in components.

## Known Features

- Comments can be edited and deleted only by their author
- Replies maintain reference to the parent comment via `parentId`
- Nested replies automatically get `@username` mentions
- Mobile layout switches to compact scoring at breakpoints

## Dependencies

- `react@^19.2.0` - UI library
- `react-dom@^19.2.0` - DOM rendering
- `tailwindcss@^4.2.0` - Styling
- `@tailwindcss/vite@^4.2.0` - Vite integration
- `react-icons@^5.5.0` - Icon components

## Contributing

Feel free to fork, modify, and improve! Some ideas for enhancement:

- Add real backend API integration
- Implement user authentication
- Persist data to localStorage or database
- Add comment filtering/sorting

---

Built with ❤️ using React + Vite
