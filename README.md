# QuestArcade - Quiz Portal

A modern, interactive quiz platform featuring Anime, Mathematics, and Valorant character quizzes with customizable timers and profile management.

## Features

- 🎯 **Three Quiz Categories:**
  - **Anime**: Questions about Naruto, JoJo's Bizarre Adventure (Stardust Crusaders), and One Piece
  - **Mathematics**: BODMAS problems and basic integration questions
  - **Valorant**: Agent abilities and character knowledge

- ⏱️ **Flexible Timer Options:**
  - Rapid: 2 minutes
  - Standard: 10 minutes
  - Marathon: 20 minutes

- 📊 **Progress Tracking:**
  - Score tracking with percentage
  - Percentile comparison against your own history
  - Best score and average percentile stats
  - Time remaining display

- 👤 **Profile System:**
  - Customizable display name
  - Emoji avatar selection
  - Accent color customization
  - All data stored locally in browser

- 🔄 **Smart Question Rotation:**
  - 10 questions per quiz
  - Questions don't repeat until the bank is cycled
  - Automatic reset when all questions are used

## How to Use

1. **Open the Website:**
   - Simply open `index.html` in any modern web browser (Chrome, Firefox, Edge, etc.)

2. **Set Your Profile:**
   - Click on your profile chip in the top right
   - Enter your display name, choose an emoji, and pick a color
   - Click "Save profile" or the ✕ button to close

3. **Start a Quiz:**
   - Select your preferred timer duration (2, 10, or 20 minutes)
   - Choose a quiz category (Anime, Math, or Valorant)
   - Click "Start quiz"

4. **Take the Quiz:**
   - Answer all 10 questions
   - Monitor your progress with the progress bar
   - Submit manually or wait for auto-submission when time runs out

5. **View Results:**
   - See your score and percentage
   - Check your percentile compared to your past runs
   - View time remaining and timer choice

## File Structure

```
quiz-portal/
├── index.html      # Main HTML structure
├── style.css       # Styling and responsive design
├── script.js       # Quiz logic, timer, and profile management
└── README.md       # This file
```

## Technologies Used

- **HTML5**: Semantic structure
- **CSS3**: Modern styling with CSS variables, flexbox, and grid
- **JavaScript (Vanilla)**: No frameworks - pure JS for all functionality
- **LocalStorage**: Client-side data persistence

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (Chromium)
- Firefox
- Safari
- Opera

## Data Storage

All data is stored locally in your browser using `localStorage`:
- Profile information (name, avatar, color)
- Quiz history and scores
- Used question tracking

To reset all data, click the "Reset stats" button in the top right.

## Features Breakdown

### Question Bank
- **Anime**: 12 questions covering Naruto, JoJo's Bizarre Adventure, and One Piece
- **Math**: 12 questions (BODMAS and integration)
- **Valorant**: 12 questions about agent abilities

### Timer System
- Real-time countdown display
- Auto-submission when time expires
- Visual timer with animated dot indicator

### Scoring System
- 1 point per correct answer
- Percentage calculation
- Percentile ranking against your own history
- Performance badges (Great!, Solid, Keep practicing)

## Customization

You can easily customize:
- **Questions**: Edit the `questionBank` object in `script.js`
- **Colors**: Modify CSS variables in `style.css`
- **Timer Options**: Adjust timer values in `index.html` select options

## License

Free to use and modify for personal or educational purposes.

## Credits

Built with ❤️ for quiz enthusiasts who love Anime, Math, and Valorant!
