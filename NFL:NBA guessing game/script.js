// Game Data
const gameData = {
    nbaTeams: [
        { full: "Atlanta Hawks", nickname: "Hawks", city: "Atlanta", conference: "Eastern", division: "Southeast", abbreviation: "ATL" },
        { full: "Boston Celtics", nickname: "Celtics", city: "Boston", conference: "Eastern", division: "Atlantic", championships: 17, abbreviation: "BOS" },
        { full: "Brooklyn Nets", nickname: "Nets", city: "Brooklyn", conference: "Eastern", division: "Atlantic", abbreviation: "BKN" },
        { full: "Charlotte Hornets", nickname: "Hornets", city: "Charlotte", conference: "Eastern", division: "Southeast", abbreviation: "CHA" },
        { full: "Chicago Bulls", nickname: "Bulls", city: "Chicago", conference: "Eastern", division: "Central", championships: 6, abbreviation: "CHI" },
        { full: "Cleveland Cavaliers", nickname: "Cavaliers", city: "Cleveland", conference: "Eastern", division: "Central", abbreviation: "CLE" },
        { full: "Dallas Mavericks", nickname: "Mavericks", city: "Dallas", conference: "Western", division: "Southwest", abbreviation: "DAL" },
        { full: "Denver Nuggets", nickname: "Nuggets", city: "Denver", conference: "Western", division: "Northwest", abbreviation: "DEN" },
        { full: "Detroit Pistons", nickname: "Pistons", city: "Detroit", conference: "Eastern", division: "Central", championships: 3, abbreviation: "DET" },
        { full: "Golden State Warriors", nickname: "Warriors", city: "Golden State", conference: "Western", division: "Pacific", championships: 7, abbreviation: "GSW" },
        { full: "Houston Rockets", nickname: "Rockets", city: "Houston", conference: "Western", division: "Southwest", championships: 2, abbreviation: "HOU" },
        { full: "Indiana Pacers", nickname: "Pacers", city: "Indiana", conference: "Eastern", division: "Central", abbreviation: "IND" },
        { full: "LA Clippers", nickname: "Clippers", city: "Los Angeles", conference: "Western", division: "Pacific", abbreviation: "LAC" },
        { full: "Los Angeles Lakers", nickname: "Lakers", city: "Los Angeles", conference: "Western", division: "Pacific", championships: 17, abbreviation: "LAL" },
        { full: "Memphis Grizzlies", nickname: "Grizzlies", city: "Memphis", conference: "Western", division: "Southwest", abbreviation: "MEM" },
        { full: "Miami Heat", nickname: "Heat", city: "Miami", conference: "Eastern", division: "Southeast", championships: 3, abbreviation: "MIA" },
        { full: "Milwaukee Bucks", nickname: "Bucks", city: "Milwaukee", conference: "Eastern", division: "Central", championships: 2, abbreviation: "MIL" },
        { full: "Minnesota Timberwolves", nickname: "Timberwolves", city: "Minnesota", conference: "Western", division: "Northwest", abbreviation: "MIN" },
        { full: "New Orleans Pelicans", nickname: "Pelicans", city: "New Orleans", conference: "Western", division: "Southwest", abbreviation: "NOP" },
        { full: "New York Knicks", nickname: "Knicks", city: "New York", conference: "Eastern", division: "Atlantic", championships: 2, abbreviation: "NYK" },
        { full: "Oklahoma City Thunder", nickname: "Thunder", city: "Oklahoma City", conference: "Western", division: "Northwest", abbreviation: "OKC" },
        { full: "Orlando Magic", nickname: "Magic", city: "Orlando", conference: "Eastern", division: "Southeast", abbreviation: "ORL" },
        { full: "Philadelphia 76ers", nickname: "76ers", city: "Philadelphia", conference: "Eastern", division: "Atlantic", championships: 3, abbreviation: "PHI" },
        { full: "Phoenix Suns", nickname: "Suns", city: "Phoenix", conference: "Western", division: "Pacific", abbreviation: "PHX" },
        { full: "Portland Trail Blazers", nickname: "Trail Blazers", city: "Portland", conference: "Western", division: "Northwest", abbreviation: "POR" },
        { full: "Sacramento Kings", nickname: "Kings", city: "Sacramento", conference: "Western", division: "Pacific", abbreviation: "SAC" },
        { full: "San Antonio Spurs", nickname: "Spurs", city: "San Antonio", conference: "Western", division: "Southwest", championships: 5, abbreviation: "SAS" },
        { full: "Toronto Raptors", nickname: "Raptors", city: "Toronto", conference: "Eastern", division: "Atlantic", championships: 1, abbreviation: "TOR" },
        { full: "Utah Jazz", nickname: "Jazz", city: "Utah", conference: "Western", division: "Northwest", abbreviation: "UTA" },
        { full: "Washington Wizards", nickname: "Wizards", city: "Washington", conference: "Eastern", division: "Southeast", abbreviation: "WAS" }
    ],
    
    nflTeams: [
        { full: "Arizona Cardinals", nickname: "Cardinals", city: "Arizona", conference: "NFC", division: "West", abbreviation: "ARI" },
        { full: "Atlanta Falcons", nickname: "Falcons", city: "Atlanta", conference: "NFC", division: "South", abbreviation: "ATL" },
        { full: "Baltimore Ravens", nickname: "Ravens", city: "Baltimore", conference: "AFC", division: "North", championships: 2, abbreviation: "BAL" },
        { full: "Buffalo Bills", nickname: "Bills", city: "Buffalo", conference: "AFC", division: "East", abbreviation: "BUF" },
        { full: "Carolina Panthers", nickname: "Panthers", city: "Carolina", conference: "NFC", division: "South", abbreviation: "CAR" },
        { full: "Chicago Bears", nickname: "Bears", city: "Chicago", conference: "NFC", division: "North", championships: 1, abbreviation: "CHI" },
        { full: "Cincinnati Bengals", nickname: "Bengals", city: "Cincinnati", conference: "AFC", division: "North", abbreviation: "CIN" },
        { full: "Cleveland Browns", nickname: "Browns", city: "Cleveland", conference: "AFC", division: "North", abbreviation: "CLE" },
        { full: "Dallas Cowboys", nickname: "Cowboys", city: "Dallas", conference: "NFC", division: "East", championships: 5, abbreviation: "DAL" },
        { full: "Denver Broncos", nickname: "Broncos", city: "Denver", conference: "AFC", division: "West", championships: 3, abbreviation: "DEN" },
        { full: "Detroit Lions", nickname: "Lions", city: "Detroit", conference: "NFC", division: "North", abbreviation: "DET" },
        { full: "Green Bay Packers", nickname: "Packers", city: "Green Bay", conference: "NFC", division: "North", championships: 4, abbreviation: "GB" },
        { full: "Houston Texans", nickname: "Texans", city: "Houston", conference: "AFC", division: "South", abbreviation: "HOU" },
        { full: "Indianapolis Colts", nickname: "Colts", city: "Indianapolis", conference: "AFC", division: "South", championships: 2, abbreviation: "IND" },
        { full: "Jacksonville Jaguars", nickname: "Jaguars", city: "Jacksonville", conference: "AFC", division: "South", abbreviation: "JAX" },
        { full: "Kansas City Chiefs", nickname: "Chiefs", city: "Kansas City", conference: "AFC", division: "West", championships: 3, abbreviation: "KC" },
        { full: "Las Vegas Raiders", nickname: "Raiders", city: "Las Vegas", conference: "AFC", division: "West", championships: 3, abbreviation: "LV" },
        { full: "Los Angeles Chargers", nickname: "Chargers", city: "Los Angeles", conference: "AFC", division: "West", abbreviation: "LAC" },
        { full: "Los Angeles Rams", nickname: "Rams", city: "Los Angeles", conference: "NFC", division: "West", championships: 2, abbreviation: "LAR" },
        { full: "Miami Dolphins", nickname: "Dolphins", city: "Miami", conference: "AFC", division: "East", championships: 2, abbreviation: "MIA" },
        { full: "Minnesota Vikings", nickname: "Vikings", city: "Minnesota", conference: "NFC", division: "North", abbreviation: "MIN" },
        { full: "New England Patriots", nickname: "Patriots", city: "New England", conference: "AFC", division: "East", championships: 6, abbreviation: "NE" },
        { full: "New Orleans Saints", nickname: "Saints", city: "New Orleans", conference: "NFC", division: "South", championships: 1, abbreviation: "NO" },
        { full: "New York Giants", nickname: "Giants", city: "New York", conference: "NFC", division: "East", championships: 4, abbreviation: "NYG" },
        { full: "New York Jets", nickname: "Jets", city: "New York", conference: "AFC", division: "East", abbreviation: "NYJ" },
        { full: "Philadelphia Eagles", nickname: "Eagles", city: "Philadelphia", conference: "NFC", division: "East", championships: 1, abbreviation: "PHI" },
        { full: "Pittsburgh Steelers", nickname: "Steelers", city: "Pittsburgh", conference: "AFC", division: "North", championships: 6, abbreviation: "PIT" },
        { full: "San Francisco 49ers", nickname: "49ers", city: "San Francisco", conference: "NFC", division: "West", championships: 5, abbreviation: "SF" },
        { full: "Seattle Seahawks", nickname: "Seahawks", city: "Seattle", conference: "NFC", division: "West", championships: 1, abbreviation: "SEA" },
        { full: "Tampa Bay Buccaneers", nickname: "Buccaneers", city: "Tampa Bay", conference: "NFC", division: "South", championships: 2, abbreviation: "TB" },
        { full: "Tennessee Titans", nickname: "Titans", city: "Tennessee", conference: "AFC", division: "South", abbreviation: "TEN" },
        { full: "Washington Commanders", nickname: "Commanders", city: "Washington", conference: "NFC", division: "East", abbreviation: "WAS" }
    ],
    
    nbaPlayers: [
        { name: "LeBron James", team: "Los Angeles Lakers", position: "Small Forward", number: 23, college: "St. Vincent-St. Mary HS" },
        { name: "Stephen Curry", team: "Golden State Warriors", position: "Point Guard", number: 30, college: "Davidson" },
        { name: "Kevin Durant", team: "Phoenix Suns", position: "Small Forward", number: 35, college: "Texas" },
        { name: "Jayson Tatum", team: "Boston Celtics", position: "Small Forward", number: 0, college: "Duke" },
        { name: "Nikola Jokić", team: "Denver Nuggets", position: "Center", number: 15, college: "Mega Basket" },
        { name: "Luka Dončić", team: "Dallas Mavericks", position: "Point Guard", number: 77, college: "Real Madrid" },
        { name: "Giannis Antetokounmpo", team: "Milwaukee Bucks", position: "Power Forward", number: 34, college: "Filathlitikos" },
        { name: "Joel Embiid", team: "Philadelphia 76ers", position: "Center", number: 21, college: "Kansas" },
        { name: "Devin Booker", team: "Phoenix Suns", position: "Shooting Guard", number: 1, college: "Kentucky" },
        { name: "Anthony Edwards", team: "Minnesota Timberwolves", position: "Shooting Guard", number: 5, college: "Georgia" },
        { name: "Kawhi Leonard", team: "LA Clippers", position: "Small Forward", number: 2, college: "San Diego State" },
        { name: "Paul George", team: "LA Clippers", position: "Small Forward", number: 13, college: "Fresno State" },
        { name: "Jimmy Butler", team: "Miami Heat", position: "Small Forward", number: 22, college: "Marquette" },
        { name: "Bam Adebayo", team: "Miami Heat", position: "Center", number: 13, college: "Kentucky" },
        { name: "Damian Lillard", team: "Milwaukee Bucks", position: "Point Guard", number: 0, college: "Weber State" },
        { name: "Jrue Holiday", team: "Boston Celtics", position: "Point Guard", number: 4, college: "UCLA" },
        { name: "Jaylen Brown", team: "Boston Celtics", position: "Shooting Guard", number: 7, college: "California" },
        { name: "Pascal Siakam", team: "Indiana Pacers", position: "Power Forward", number: 43, college: "New Mexico State" },
        { name: "Zion Williamson", team: "New Orleans Pelicans", position: "Power Forward", number: 1, college: "Duke" },
        { name: "Ja Morant", team: "Memphis Grizzlies", position: "Point Guard", number: 12, college: "Murray State" },
        { name: "Shai Gilgeous-Alexander", team: "Oklahoma City Thunder", position: "Point Guard", number: 2, college: "Kentucky" },
        { name: "Victor Wembanyama", team: "San Antonio Spurs", position: "Center", number: 1, college: "Metropolitans 92" },
        { name: "Paolo Banchero", team: "Orlando Magic", position: "Power Forward", number: 5, college: "Duke" },
        { name: "Chet Holmgren", team: "Oklahoma City Thunder", position: "Center", number: 7, college: "Gonzaga" },
        { name: "Tyrese Haliburton", team: "Indiana Pacers", position: "Point Guard", number: 0, college: "Iowa State" },
        { name: "De'Aaron Fox", team: "Sacramento Kings", position: "Point Guard", number: 5, college: "Kentucky" },
        { name: "Donovan Mitchell", team: "Cleveland Cavaliers", position: "Shooting Guard", number: 45, college: "Louisville" },
        { name: "Karl-Anthony Towns", team: "Minnesota Timberwolves", position: "Center", number: 32, college: "Kentucky" },
        { name: "Rudy Gobert", team: "Minnesota Timberwolves", position: "Center", number: 27, college: "Cholet Basket" },
        { name: "Kyrie Irving", team: "Dallas Mavericks", position: "Point Guard", number: 11, college: "Duke" }
    ],
    
    nflPlayers: [
        { name: "Patrick Mahomes", team: "Kansas City Chiefs", position: "Quarterback", number: 15, college: "Texas Tech" },
        { name: "Travis Kelce", team: "Kansas City Chiefs", position: "Tight End", number: 87, college: "Cincinnati" },
        { name: "Josh Allen", team: "Buffalo Bills", position: "Quarterback", number: 17, college: "Wyoming" },
        { name: "Tyreek Hill", team: "Miami Dolphins", position: "Wide Receiver", number: 10, college: "West Alabama" },
        { name: "Micah Parsons", team: "Dallas Cowboys", position: "Linebacker", number: 11, college: "Penn State" },
        { name: "Christian McCaffrey", team: "San Francisco 49ers", position: "Running Back", number: 23, college: "Stanford" },
        { name: "Lamar Jackson", team: "Baltimore Ravens", position: "Quarterback", number: 8, college: "Louisville" },
        { name: "Justin Jefferson", team: "Minnesota Vikings", position: "Wide Receiver", number: 18, college: "LSU" },
        { name: "Aaron Donald", team: "Los Angeles Rams", position: "Defensive Tackle", number: 99, college: "Pittsburgh" },
        { name: "Jalen Hurts", team: "Philadelphia Eagles", position: "Quarterback", number: 1, college: "Oklahoma" },
        { name: "C.J. Stroud", team: "Houston Texans", position: "Quarterback", number: 7, college: "Ohio State" },
        { name: "Joe Burrow", team: "Cincinnati Bengals", position: "Quarterback", number: 9, college: "LSU" },
        { name: "Dak Prescott", team: "Dallas Cowboys", position: "Quarterback", number: 4, college: "Mississippi State" },
        { name: "Tua Tagovailoa", team: "Miami Dolphins", position: "Quarterback", number: 1, college: "Alabama" },
        { name: "Brock Purdy", team: "San Francisco 49ers", position: "Quarterback", number: 13, college: "Iowa State" },
        { name: "CeeDee Lamb", team: "Dallas Cowboys", position: "Wide Receiver", number: 88, college: "Oklahoma" },
        { name: "Davante Adams", team: "Las Vegas Raiders", position: "Wide Receiver", number: 17, college: "Fresno State" },
        { name: "Cooper Kupp", team: "Los Angeles Rams", position: "Wide Receiver", number: 10, college: "Eastern Washington" },
        { name: "Stefon Diggs", team: "Buffalo Bills", position: "Wide Receiver", number: 14, college: "Maryland" },
        { name: "Amon-Ra St. Brown", team: "Detroit Lions", position: "Wide Receiver", number: 14, college: "USC" },
        { name: "Derrick Henry", team: "Baltimore Ravens", position: "Running Back", number: 22, college: "Alabama" },
        { name: "Saquon Barkley", team: "Philadelphia Eagles", position: "Running Back", number: 26, college: "Penn State" },
        { name: "Breece Hall", team: "New York Jets", position: "Running Back", number: 20, college: "Iowa State" },
        { name: "Jonathan Taylor", team: "Indianapolis Colts", position: "Running Back", number: 28, college: "Wisconsin" },
        { name: "Travis Etienne", team: "Jacksonville Jaguars", position: "Running Back", number: 1, college: "Clemson" },
        { name: "George Kittle", team: "San Francisco 49ers", position: "Tight End", number: 85, college: "Iowa" },
        { name: "Mark Andrews", team: "Baltimore Ravens", position: "Tight End", number: 89, college: "Oklahoma" },
        { name: "T.J. Hockenson", team: "Minnesota Vikings", position: "Tight End", number: 87, college: "Iowa" },
        { name: "Myles Garrett", team: "Cleveland Browns", position: "Defensive End", number: 95, college: "Texas A&M" },
        { name: "Nick Bosa", team: "San Francisco 49ers", position: "Defensive End", number: 97, college: "Ohio State" },
        { name: "T.J. Watt", team: "Pittsburgh Steelers", position: "Linebacker", number: 90, college: "Wisconsin" },
        { name: "Maxx Crosby", team: "Las Vegas Raiders", position: "Defensive End", number: 98, college: "Eastern Michigan" },
        { name: "Jalen Ramsey", team: "Miami Dolphins", position: "Cornerback", number: 5, college: "Florida State" },
        { name: "Xavien Howard", team: "Miami Dolphins", position: "Cornerback", number: 25, college: "Baylor" },
        { name: "Darius Slay", team: "Philadelphia Eagles", position: "Cornerback", number: 2, college: "Mississippi State" }
    ]
};

// Game State
let gameState = {
    score: 0,
    currentAnswer: null,
    currentCategory: null,
    currentType: null, // 'team' or 'player'
    currentLeague: null, // 'NBA' or 'NFL'
    guessesLeft: 5,
    hintsRevealed: 0,
    hints: [],
    roundActive: false
};

// DOM Elements
const startScreen = document.getElementById('startScreen');
const gameScreen = document.getElementById('gameScreen');
const playButton = document.getElementById('playButton');
const nextRoundButton = document.getElementById('nextRoundButton');
const guessInput = document.getElementById('guessInput');
const submitGuess = document.getElementById('submitGuess');
const currentScore = document.getElementById('currentScore');
const guessesLeft = document.getElementById('guessesLeft');
const categoryName = document.getElementById('categoryName');
const blackedOutText = document.getElementById('blackedOutText');
const hintsContainer = document.getElementById('hintsContainer');
const feedbackSection = document.getElementById('feedbackSection');
const highScoreDisplay = document.getElementById('highScoreDisplay');
const highScoreGame = document.getElementById('highScoreGame');
const logoDisplay = document.getElementById('logoDisplay');

// Initialize
function init() {
    loadHighScore();
    playButton.addEventListener('click', startGame);
    nextRoundButton.addEventListener('click', startNewRound);
    submitGuess.addEventListener('click', handleGuess);
    guessInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && gameState.roundActive) {
            handleGuess();
        }
    });
}

// Load high score from localStorage
function loadHighScore() {
    const highScore = localStorage.getItem('sportsGuessrHighScore') || '0';
    const highScoreNum = parseInt(highScore);
    
    if (highScoreNum > 0) {
        highScoreDisplay.textContent = `High Score: ${highScoreNum}`;
    } else {
        highScoreDisplay.textContent = '';
    }
    
    // Update game screen high score display
    if (highScoreGame) {
        highScoreGame.textContent = highScoreNum;
    }
}

// Save high score to localStorage
function saveHighScore() {
    const currentHighScore = parseInt(localStorage.getItem('sportsGuessrHighScore') || '0');
    if (gameState.score > currentHighScore) {
        localStorage.setItem('sportsGuessrHighScore', gameState.score.toString());
        highScoreDisplay.textContent = `High Score: ${gameState.score}`;
        if (highScoreGame) {
            highScoreGame.textContent = gameState.score;
        }
    }
}

// Start game
function startGame() {
    startScreen.classList.remove('active');
    gameScreen.classList.add('active');
    gameState.score = 0;
    updateScore();
    loadHighScore(); // Load high score when starting game
    startNewRound();
}

// Start new round
function startNewRound() {
    gameState.roundActive = true;
    gameState.guessesLeft = 5;
    gameState.hintsRevealed = 0;
    gameState.hints = [];
    
    // Randomly select category
    const categories = ['nbaTeam', 'nflTeam', 'nbaPlayer', 'nflPlayer'];
    const selectedCategory = categories[Math.floor(Math.random() * categories.length)];
    
    let answer, categoryDisplay, type;
    
    switch(selectedCategory) {
        case 'nbaTeam':
            answer = gameData.nbaTeams[Math.floor(Math.random() * gameData.nbaTeams.length)];
            categoryDisplay = 'NBA Team';
            type = 'team';
            gameState.currentAnswer = answer.full;
            gameState.currentCategory = answer;
            gameState.currentLeague = 'NBA';
            break;
        case 'nflTeam':
            answer = gameData.nflTeams[Math.floor(Math.random() * gameData.nflTeams.length)];
            categoryDisplay = 'NFL Team';
            type = 'team';
            gameState.currentAnswer = answer.full;
            gameState.currentCategory = answer;
            gameState.currentLeague = 'NFL';
            break;
        case 'nbaPlayer':
            answer = gameData.nbaPlayers[Math.floor(Math.random() * gameData.nbaPlayers.length)];
            categoryDisplay = 'NBA Player';
            type = 'player';
            gameState.currentAnswer = answer.name;
            gameState.currentCategory = answer;
            gameState.currentLeague = 'NBA';
            break;
        case 'nflPlayer':
            answer = gameData.nflPlayers[Math.floor(Math.random() * gameData.nflPlayers.length)];
            categoryDisplay = 'NFL Player';
            type = 'player';
            gameState.currentAnswer = answer.name;
            gameState.currentCategory = answer;
            gameState.currentLeague = 'NFL';
            break;
    }
    
    gameState.currentType = type;
    categoryName.textContent = categoryDisplay;
    blackedOutText.textContent = generateBlackedOutDisplay(gameState.currentAnswer);
    
    // Reset logo filter
    logoDisplay.style.filter = 'brightness(0.15) contrast(1.5) grayscale(100%)';
    logoDisplay.style.opacity = '0.3';
    
    // Display logo (blacked out)
    displayLogo(answer, type);
    
    hintsContainer.innerHTML = '';
    feedbackSection.textContent = '';
    feedbackSection.className = 'feedback';
    nextRoundButton.style.display = 'none';
    guessInput.value = '';
    guessInput.disabled = false;
    submitGuess.disabled = false;
    updateGuessesLeft();
}

// Handle guess submission
function handleGuess() {
    if (!gameState.roundActive || gameState.guessesLeft <= 0) return;
    
    const userGuess = guessInput.value.trim();
    if (!userGuess) return;
    
    const isCorrect = checkGuess(userGuess);
    
    if (isCorrect) {
        // Correct guess
        gameState.score++;
        updateScore();
        saveHighScore();
        gameState.roundActive = false;
        guessInput.disabled = true;
        submitGuess.disabled = true;
        
        feedbackSection.textContent = `Correct! The answer was: ${gameState.currentAnswer}`;
        feedbackSection.className = 'feedback correct';
        blackedOutText.textContent = gameState.currentAnswer;
        // Reveal logo (if it's a player)
        if (gameState.currentType === 'player') {
            logoDisplay.className = 'logo-revealed';
            logoDisplay.style.filter = 'brightness(1) contrast(1) grayscale(0%)';
            logoDisplay.style.opacity = '1';
        }
        nextRoundButton.style.display = 'block';
    } else {
        // Wrong guess
        gameState.guessesLeft--;
        updateGuessesLeft();
        
        if (gameState.guessesLeft > 0) {
            // Reveal hint
            gameState.hintsRevealed++;
            const hint = generateHint(gameState.hintsRevealed);
            gameState.hints.push(hint);
            displayHints();
            
            feedbackSection.textContent = `Nice try! ${gameState.guessesLeft} guess${gameState.guessesLeft > 1 ? 'es' : ''} left.`;
            feedbackSection.className = 'feedback incorrect';
        } else {
            // Out of guesses
            gameState.roundActive = false;
            guessInput.disabled = true;
            submitGuess.disabled = true;
            
            feedbackSection.textContent = `Out of guesses! The correct answer was: ${gameState.currentAnswer}`;
            feedbackSection.className = 'feedback incorrect';
            blackedOutText.textContent = gameState.currentAnswer;
            // Reveal logo (if it's a player)
            if (gameState.currentType === 'player') {
                logoDisplay.className = 'logo-revealed';
                logoDisplay.style.filter = 'brightness(1) contrast(1) grayscale(0%)';
                logoDisplay.style.opacity = '1';
            }
            nextRoundButton.style.display = 'block';
        }
    }
    
    guessInput.value = '';
    guessInput.focus();
}

// Check if guess is correct
function checkGuess(guess) {
    const normalizedGuess = guess.toLowerCase().trim();
    const normalizedAnswer = gameState.currentAnswer.toLowerCase();
    
    // Direct match
    if (normalizedGuess === normalizedAnswer) {
        return true;
    }
    
    // Check nickname for teams
    if (gameState.currentType === 'team' && gameState.currentCategory.nickname) {
        const normalizedNickname = gameState.currentCategory.nickname.toLowerCase();
        if (normalizedGuess === normalizedNickname) {
            return true;
        }
    }
    
    // Check last name for players
    if (gameState.currentType === 'player') {
        const nameParts = gameState.currentAnswer.split(' ');
        if (nameParts.length > 1) {
            const lastName = nameParts[nameParts.length - 1].toLowerCase();
            if (normalizedGuess === lastName) {
                return true;
            }
        }
    }
    
    // Check common variations (nicknames that might be used)
    const commonNicknames = {
        'pats': 'new england patriots',
        'lakers': 'los angeles lakers',
        'celtics': 'boston celtics',
        'warriors': 'golden state warriors',
        'cowboys': 'dallas cowboys',
        'chiefs': 'kansas city chiefs',
        'niners': 'san francisco 49ers',
        'pack': 'green bay packers',
        'packers': 'green bay packers'
    };
    
    if (commonNicknames[normalizedGuess]) {
        return commonNicknames[normalizedGuess] === normalizedAnswer;
    }
    
    return false;
}

// Generate hint based on hint number
function generateHint(hintNumber) {
    const answer = gameState.currentCategory;
    const type = gameState.currentType;
    
    switch(hintNumber) {
        case 1:
            if (type === 'team') {
                return `Hint 1: ${gameState.currentLeague}, ${answer.conference || 'Conference'}, ${answer.division || 'Division'}.`;
            } else {
                return `Hint 1: ${gameState.currentLeague}, ${answer.position}.`;
            }
        
        case 2:
            if (type === 'team') {
                return `Hint 2: City: ${answer.city}.`;
            } else {
                return `Hint 2: Plays for: ${answer.team}.`;
            }
        
        case 3:
            if (type === 'team') {
                if (answer.championships) {
                    return `Hint 3: Won ${answer.championships} championship${answer.championships > 1 ? 's' : ''}.`;
                } else {
                    return `Hint 3: Plays in the ${answer.division || 'league'}.`;
                }
            } else {
                if (answer.number !== undefined) {
                    return `Hint 3: Jersey number: #${answer.number}.`;
                } else {
                    return `Hint 3: College: ${answer.college}.`;
                }
            }
        
        case 4:
            const initials = getInitials(gameState.currentAnswer);
            return `Hint 4: Initials: ${initials}.`;
        
        case 5:
            return `Hint 5: ${getPartialName(gameState.currentAnswer)}`;
        
        default:
            return '';
    }
}

// Generate blacked-out display matching answer length
function generateBlackedOutDisplay(answer) {
    return answer.split('').map(char => {
        if (char === ' ') {
            return ' '; // Keep spaces as spaces
        } else {
            return '█'; // Replace letters with boxes
        }
    }).join('');
}

// Get initials from name
function getInitials(name) {
    return name.split(' ').map(word => word[0].toUpperCase()).join(' ');
}

// Get partial name with some letters blanked
function getPartialName(name) {
    const words = name.split(' ');
    return words.map(word => {
        if (word.length <= 2) return word;
        const visibleChars = Math.ceil(word.length / 3);
        let result = '';
        for (let i = 0; i < word.length; i++) {
            if (i < visibleChars || i === word.length - 1) {
                result += word[i];
            } else {
                result += '_';
            }
        }
        return result;
    }).join(' ');
}

// Display hints
function displayHints() {
    hintsContainer.innerHTML = '';
    gameState.hints.forEach(hint => {
        const hintElement = document.createElement('div');
        hintElement.className = 'hint-item';
        hintElement.textContent = hint;
        hintsContainer.appendChild(hintElement);
    });
    // Scroll to bottom
    hintsContainer.scrollTop = hintsContainer.scrollHeight;
}

// Update score display
function updateScore() {
    currentScore.textContent = gameState.score;
}

// Update guesses left display
function updateGuessesLeft() {
    guessesLeft.textContent = gameState.guessesLeft;
}

// Get logo URL for a team
function getLogoUrl(teamData, league) {
    if (teamData.logoUrl) {
        return teamData.logoUrl;
    }
    // Generate logo URL from abbreviation using ESPN CDN pattern
    const abbrev = teamData.abbreviation.toLowerCase();
    if (league === 'NBA') {
        return `https://a.espncdn.com/i/teamlogos/nba/500/${abbrev}.png`;
    } else {
        return `https://a.espncdn.com/i/teamlogos/nfl/500/${abbrev}.png`;
    }
}

// Display logo (blacked out)
function displayLogo(answer, type) {
    if (type === 'team') {
        // For teams, don't show logo/abbreviation (too easy)
        logoDisplay.style.display = 'none';
        return;
    } else {
        // For players, find their team and show team logo (blacked out)
        logoDisplay.style.display = 'block';
        const teamName = answer.team;
        // Search in NBA teams
        let teamData = gameData.nbaTeams.find(t => t.full === teamName);
        let league = 'NBA';
        // If not found, search in NFL teams
        if (!teamData) {
            teamData = gameData.nflTeams.find(t => t.full === teamName);
            league = 'NFL';
        }
        
        if (teamData && teamData.abbreviation) {
            // Use actual logo image
            logoDisplay.src = getLogoUrl(teamData, league);
            logoDisplay.alt = teamData.abbreviation;
            logoDisplay.className = 'logo-blacked-out';
        } else {
            // Fallback if team not found
            logoDisplay.style.display = 'none';
        }
    }
}

// Initialize game when page loads
init();

