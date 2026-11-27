/**
 * ============================================================================
 * TICKET COUNTER – ANSWER TO SELL
 * A Web-Based Data Structures & Algorithms Mini Project Game
 * Core Logic: Queue Data Structure (FIFO), Scoring, Anger System, Timer & Audio
 * ============================================================================
 */

'use strict';

/* ==========================================================================
   1. DATA STRUCTURE: QUEUE (FIFO IMPLEMENTATION)
   ========================================================================== */
class Queue {
  constructor() {
    this.items = [];
  }

  /**
   * Adds an item to the rear of the queue (ENQUEUE)
   * @param {*} element
   */
  enqueue(element) {
    this.items.push(element);
  }

  /**
   * Removes and returns the item from the front of the queue (DEQUEUE)
   * @returns {*} Removed element or null if empty
   */
  dequeue() {
    if (this.isEmpty()) {
      return null;
    }
    return this.items.shift();
  }

  /**
   * Views the front item without removing it (PEEK / FRONT)
   * @returns {*} Front element or null if empty
   */
  peek() {
    if (this.isEmpty()) {
      return null;
    }
    return this.items[0];
  }

  /**
   * Checks whether the queue is empty
   * @returns {boolean}
   */
  isEmpty() {
    return this.items.length === 0;
  }

  /**
   * Returns a copy of the current items in FIFO order
   * @returns {Array}
   */
  display() {
    return [...this.items];
  }

  /**
   * Returns the current number of elements in the queue
   * @returns {number}
   */
  size() {
    return this.items.length;
  }

  /**
   * Clears all elements from the queue
   */
  clear() {
    this.items = [];
  }
}

/* ==========================================================================
   2. SOUND SYNTHESIS ENGINE (Pure Web Audio API - Zero External Dependencies)
   ========================================================================== */
class SoundEngine {
  constructor() {
    this.audioCtx = null;
    this.muted = false;
  }

  init() {
    if (!this.audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        this.audioCtx = new AudioContextClass();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  playTone(freq, type = 'sine', duration = 0.15, gainVal = 0.2, delay = 0) {
    if (this.muted) return;
    this.init();
    if (!this.audioCtx) return;

    setTimeout(() => {
      try {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);

        gain.gain.setValueAtTime(gainVal, this.audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + duration);

        osc.connect(gain);
        gain.connect(this.audioCtx.destination);

        osc.start();
        osc.stop(this.audioCtx.currentTime + duration);
      } catch (e) {
        // Fallback gracefully if audio blocked
      }
    }, delay * 1000);
  }

  playCorrect() {
    this.playTone(523.25, 'triangle', 0.12, 0.25, 0);       // C5
    this.playTone(659.25, 'triangle', 0.12, 0.25, 0.1);     // E5
    this.playTone(783.99, 'triangle', 0.25, 0.3, 0.2);      // G5
    this.playTone(1046.50, 'sine', 0.35, 0.35, 0.3);        // C6 (Trophy chime)
  }

  playWrong() {
    this.playTone(280, 'sawtooth', 0.18, 0.3, 0);
    this.playTone(190, 'sawtooth', 0.35, 0.35, 0.15);
  }

  playTicketStamp() {
    this.playTone(800, 'square', 0.05, 0.15, 0);
    this.playTone(400, 'sine', 0.1, 0.2, 0.05);
  }

  playAngerWarning() {
    this.playTone(330, 'square', 0.15, 0.2, 0);
    this.playTone(310, 'square', 0.2, 0.25, 0.15);
  }

  playLifeLost() {
    this.playTone(220, 'sawtooth', 0.2, 0.35, 0);
    this.playTone(164.81, 'sawtooth', 0.25, 0.35, 0.15);
    this.playTone(110, 'sawtooth', 0.45, 0.4, 0.3);
  }

  playVictory() {
    const melody = [523, 659, 784, 1046, 784, 1046];
    melody.forEach((freq, i) => {
      this.playTone(freq, 'triangle', 0.2, 0.25, i * 0.14);
    });
  }

  playGameOver() {
    const tones = [392, 370, 349, 311, 261];
    tones.forEach((freq, i) => {
      this.playTone(freq, 'sawtooth', 0.3, 0.3, i * 0.2);
    });
  }
}

/* ==========================================================================
   3. DSA QUESTION BANK (26 Curated Questions Across 8 Topics)
   ========================================================================== */
const DSA_QUESTION_BANK = [
  // TOPIC: QUEUE
  {
    topic: 'Queue',
    question: 'Which principle governs the basic operation of a standard Queue data structure?',
    options: ['LIFO (Last In First Out)', 'FIFO (First In First Out)', 'FILO (First In Last Out)', 'Random Access'],
    correct: 1,
    explanation: 'A Queue adheres strictly to the FIFO (First-In, First-Out) principle, just like customers in a ticket line.'
  },
  {
    topic: 'Queue',
    question: 'In a circular queue implemented using an array of size N, how is the REAR index advanced?',
    options: ['rear = (rear + 1) % N', 'rear = rear + 1', 'rear = (rear - 1) % N', 'rear = N % rear'],
    correct: 0,
    explanation: 'Modulo arithmetic rear = (rear + 1) % N wraps the rear pointer back to 0 when it exceeds the array bounds.'
  },
  {
    topic: 'Queue',
    question: 'What is the time complexity to enqueue and dequeue elements in an optimized linked-list Queue?',
    options: ['O(N) for both', 'O(1) for enqueue, O(N) for dequeue', 'O(1) for both', 'O(log N) for both'],
    correct: 2,
    explanation: 'With head and tail pointers maintained, both enqueue and dequeue execute in constant time O(1).'
  },

  // TOPIC: STACK
  {
    topic: 'Stack',
    question: 'Which of the following data structures is typically utilized to convert an Infix expression to Postfix?',
    options: ['Queue', 'Stack', 'Binary Tree', 'Priority Queue'],
    correct: 1,
    explanation: 'A Stack is used to temporarily store operators based on their precedence during infix to postfix conversion.'
  },
  {
    topic: 'Stack',
    question: 'What runtime error occurs when you attempt to pop an element from an empty stack?',
    options: ['Stack Overflow', 'Stack Underflow', 'Segmentation Fault', 'Buffer Underflow'],
    correct: 1,
    explanation: 'Attempting to pop or peek an empty stack results in a Stack Underflow condition.'
  },
  {
    topic: 'Stack',
    question: 'Which traversal/execution mechanism naturally relies on the Call Stack in computers?',
    options: ['Recursion', 'Linear Loop', 'Hash Hashing', 'Array Slicing'],
    correct: 0,
    explanation: 'Function call states and local variables are pushed onto the system Call Stack during recursive calls.'
  },

  // TOPIC: LINKED LIST
  {
    topic: 'Linked List',
    question: 'What is the worst-case time complexity to search for an element in a Singly Linked List of size N?',
    options: ['O(1)', 'O(log N)', 'O(N)', 'O(N log N)'],
    correct: 2,
    explanation: 'Because linked lists do not support random indexing, searching requires sequential traversal in O(N) time.'
  },
  {
    topic: 'Linked List',
    question: 'Which pointer characteristic distinguishes a Doubly Linked List node from a Singly Linked List node?',
    options: ['Two data fields', 'Next and Prev pointers', 'A pointer to the root', 'A circular tail pointer'],
    correct: 1,
    explanation: 'A Doubly Linked List node contains pointers to both the next node and the previous node.'
  },
  {
    topic: 'Linked List',
    question: 'Floyd\'s Cycle-Finding Algorithm (Tortoise and Hare) uses two pointers moving at what speeds?',
    options: ['Same speed', '1 step and 2 steps per iteration', '1 step and 3 steps per iteration', 'Random steps'],
    correct: 1,
    explanation: 'Slow moves 1 node at a time while fast moves 2 nodes at a time; if a cycle exists, they must collide.'
  },

  // TOPIC: TREE
  {
    topic: 'Tree',
    question: 'What is the maximum number of nodes in a Binary Tree of height H (where root height = 0)?',
    options: ['2^H', '2^(H + 1) - 1', '2^H - 1', '2^(H - 1)'],
    correct: 1,
    explanation: 'A full binary tree has 2^(H + 1) - 1 nodes. For example, height 2 has 2^(3) - 1 = 7 nodes.'
  },
  {
    topic: 'Tree',
    question: 'Which tree traversal visits the nodes in the order: Root -> Left Subtree -> Right Subtree?',
    options: ['Inorder Traversal', 'Postorder Traversal', 'Preorder Traversal', 'Level Order Traversal'],
    correct: 2,
    explanation: 'Preorder processes Root first, then recurses on the Left subtree, followed by the Right subtree.'
  },
  {
    topic: 'Tree',
    question: 'Which self-balancing binary search tree ensures the heights of two child subtrees differ by at most 1?',
    options: ['B-Tree', 'AVL Tree', 'Trie', 'Red-Black Tree with height difference 0'],
    correct: 1,
    explanation: 'In an AVL Tree, the balance factor (height(left) - height(right)) for every node must be -1, 0, or +1.'
  },

  // TOPIC: BINARY SEARCH TREE
  {
    topic: 'Binary Search Tree',
    question: 'In a valid Binary Search Tree (BST), which traversal produces values in sorted ascending order?',
    options: ['Preorder', 'Inorder', 'Postorder', 'Breadth-First'],
    correct: 1,
    explanation: 'Inorder traversal (Left -> Node -> Right) visits values of a BST in strictly sorted non-decreasing order.'
  },
  {
    topic: 'Binary Search Tree',
    question: 'What is the worst-case search time complexity in a skewed Binary Search Tree of N elements?',
    options: ['O(log N)', 'O(1)', 'O(N)', 'O(N^2)'],
    correct: 2,
    explanation: 'When a BST degenerates into a linear chain (like a linked list), searching degrades to O(N).'
  },
  {
    topic: 'Binary Search Tree',
    question: 'Where is the minimum value always located in a standard Binary Search Tree?',
    options: ['At the root', 'At the rightmost leaf', 'At the leftmost node', 'Any leaf node'],
    correct: 2,
    explanation: 'Because every left child is smaller than its parent, the leftmost node always holds the minimum key.'
  },

  // TOPIC: GRAPH
  {
    topic: 'Graph',
    question: 'Which graph traversal algorithm uses a Queue data structure to visit vertices level by level?',
    options: ['Depth First Search (DFS)', 'Breadth First Search (BFS)', 'Dijkstra Algorithm', 'Topological Sort'],
    correct: 1,
    explanation: 'BFS (Breadth First Search) utilizes a Queue to discover neighboring vertices level-by-level.'
  },
  {
    topic: 'Graph',
    question: 'What is the space complexity of representing a graph with V vertices using an Adjacency Matrix?',
    options: ['O(V)', 'O(V + E)', 'O(V^2)', 'O(E^2)'],
    correct: 2,
    explanation: 'An Adjacency Matrix requires a 2D array of size V x V, consuming O(V^2) space regardless of edges.'
  },
  {
    topic: 'Graph',
    question: 'Dijkstra\'s algorithm finds the shortest path in a graph. What graph condition causes it to fail?',
    options: ['Directed edges', 'Cycles', 'Negative edge weights', 'Unweighted edges'],
    correct: 2,
    explanation: 'Dijkstra assumes paths cannot decrease in weight once finalized; negative edge weights invalidate this.'
  },

  // TOPIC: SORTING
  {
    topic: 'Sorting',
    question: 'Which sorting algorithm uses a Divide-and-Conquer strategy and guarantees O(N log N) worst-case time?',
    options: ['Quick Sort', 'Merge Sort', 'Bubble Sort', 'Insertion Sort'],
    correct: 1,
    explanation: 'Merge Sort divides arrays in half and merges them in O(N log N) time in best, average, and worst cases.'
  },
  {
    topic: 'Sorting',
    question: 'What is the worst-case time complexity of Quick Sort (e.g. when picking the worst pivot)?',
    options: ['O(N log N)', 'O(N)', 'O(N^2)', 'O(log N)'],
    correct: 2,
    explanation: 'When an unbalanced partition occurs (e.g., sorted array with first element as pivot), Quick Sort degrades to O(N^2).'
  },
  {
    topic: 'Sorting',
    question: 'A sorting algorithm is called "Stable" if it preserves what property?',
    options: ['Smallest memory footprint', 'Relative order of equal elements', 'O(N) runtime', 'Recursion depth'],
    correct: 1,
    explanation: 'A stable sort ensures that elements with identical keys appear in the same relative order in the output.'
  },

  // TOPIC: SEARCHING
  {
    topic: 'Searching',
    question: 'What prerequisite must be satisfied before Binary Search can be executed on an array?',
    options: ['The array must be sorted', 'The array must be dynamic', 'The array must contain positive integers', 'The array must be a tree'],
    correct: 0,
    explanation: 'Binary Search divides search intervals in half; it fundamentally requires the elements to be sorted.'
  },
  {
    topic: 'Searching',
    question: 'What is the time complexity of Binary Search on a sorted array containing N elements?',
    options: ['O(N)', 'O(log N)', 'O(N log N)', 'O(1)'],
    correct: 1,
    explanation: 'Binary Search halves the remaining search range on every comparison, giving logarithmic time O(log N).'
  },
  {
    topic: 'Searching',
    question: 'In Interpolation Search, under what distribution condition does it achieve average O(log(log N)) time?',
    options: ['Strictly random numbers', 'Uniformly distributed sorted data', 'Exponentially distributed data', 'Reverse sorted data'],
    correct: 1,
    explanation: 'Interpolation Search estimates the target position based on key values, achieving O(log log N) for uniform data.'
  },

  // EXTRA HYBRID DSA CHALLENGES
  {
    topic: 'Queue',
    question: 'Which specialized queue allows insertion and deletion from both the front and the rear ends?',
    options: ['Circular Queue', 'Deque (Double-Ended Queue)', 'Priority Queue', 'Monotonic Stack'],
    correct: 1,
    explanation: 'A Deque (Double-Ended Queue) provides push_front, pop_front, push_back, and pop_back operations.'
  },
  {
    topic: 'Stack',
    question: 'Checking for balanced parentheses in an expression `{[()]}` is a classic application of which structure?',
    options: ['Queue', 'Linked List', 'Stack', 'Binary Tree'],
    correct: 2,
    explanation: 'Opening brackets are pushed onto the Stack; each closing bracket must match the popped opening bracket.'
  }
];

/* ==========================================================================
   4. CUSTOMER PROFILE TEMPLATES (12 Unique Character Archetypes)
   ========================================================================== */
const CUSTOMER_TEMPLATES = [
  { name: 'Alice Cooper', avatar: '👩‍🎤', movie: 'The Matrix of Trees', ticketCount: 2 },
  { name: 'Dr. Sheldon', avatar: '👨‍🔬', movie: 'Lord of the Stacks', ticketCount: 1 },
  { name: 'Grandma Betty', avatar: '👵', movie: 'Finding FIFO', ticketCount: 3 },
  { name: 'Detective Holmes', avatar: '🕵️‍♂️', movie: 'Binary Search Mystery', ticketCount: 1 },
  { name: 'Chef Mario', avatar: '👨‍🍳', movie: 'Ratatouille & Hash Tables', ticketCount: 4 },
  { name: 'Cyber Ninja', avatar: '🥷', movie: 'Ghost in the Graph', ticketCount: 2 },
  { name: 'Captain Jack', avatar: '🏴‍☠️', movie: 'Pirates of the Linked List', ticketCount: 2 },
  { name: 'Astronaut Luna', avatar: '👩‍🚀', movie: 'Interstellar QuickSort', ticketCount: 1 },
  { name: 'Professor Oak', avatar: '👨‍🏫', movie: 'Pokémon: Tree Traversal', ticketCount: 3 },
  { name: 'Popstar Stella', avatar: '👸', movie: 'A Star Is Sorted', ticketCount: 2 },
  { name: 'Wizard Gandalf', avatar: '🧙‍♂️', movie: 'The Fellowship of BFS', ticketCount: 1 },
  { name: 'Viking Ragnar', avatar: '🧔', movie: 'Vikings: Heap of Valhalla', ticketCount: 2 }
];

/* ==========================================================================
   5. GAME STATE CONTROLLER
   ========================================================================== */
class TicketCounterGame {
  constructor() {
    // Data structures
    this.customerQueue = new Queue();
    this.questionBank = [...DSA_QUESTION_BANK];
    this.sound = new SoundEngine();

    // Game stats
    this.score = 0;
    this.ticketsSold = 0;
    this.initialCustomerCount = 10;
    this.lives = 3;
    this.timerSeconds = 0;
    this.timerInterval = null;
    this.isGameActive = false;
    this.isProcessingTurn = false;

    // Current interaction
    this.currentCustomer = null;
    this.currentAnger = 0; // 0, 50, 100
    this.currentQuestion = null;
    this.questionCounter = 0;
    this.usedQuestionIndices = new Set();

    // DOM Elements Cache
    this.dom = {
      // Screens
      screenHome: document.getElementById('screen-home'),
      screenGame: document.getElementById('screen-game'),

      // Buttons
      btnPlayGame: document.getElementById('btn-play-game'),
      btnHowToPlay: document.getElementById('btn-how-to-play'),
      btnToggleSound: document.getElementById('btn-toggle-sound'),
      soundIcon: document.getElementById('sound-icon'),
      btnHomeExit: document.getElementById('btn-home-exit'),

      // Scoreboard
      scoreDisplay: document.getElementById('score-display'),
      ticketsDisplay: document.getElementById('tickets-display'),
      customersLeftDisplay: document.getElementById('customers-left-display'),
      livesDisplay: document.getElementById('lives-display'),
      timerDisplay: document.getElementById('timer-display'),

      // Active Customer
      customerCardActive: document.getElementById('active-customer-card'),
      customerAvatar: document.getElementById('current-customer-avatar'),
      customerMoodBadge: document.getElementById('customer-mood-badge'),
      customerName: document.getElementById('current-customer-name'),
      customerMovie: document.getElementById('current-customer-movie'),
      customerDialogue: document.getElementById('customer-dialogue'),
      speechBubble: document.getElementById('customer-speech-bubble'),

      // Anger Meter
      angerBarFill: document.getElementById('anger-bar-fill'),
      angerPercentage: document.getElementById('anger-percentage'),
      angerStatusText: document.getElementById('anger-status-text'),

      // Ticket Dispenser
      animatedTicket: document.getElementById('animated-ticket'),
      dispenserLight: document.getElementById('dispenser-status-light'),

      // Question & Options
      questionTopic: document.getElementById('question-topic'),
      questionTracker: document.getElementById('q-number'),
      questionText: document.getElementById('question-text'),
      optionsContainer: document.getElementById('options-container'),
      feedbackBox: document.getElementById('feedback-box'),
      feedbackIcon: document.getElementById('feedback-icon'),
      feedbackTitle: document.getElementById('feedback-title'),
      feedbackExplanation: document.getElementById('feedback-explanation'),

      // Queue Visualizer HUD & Strip
      hudFrontVal: document.getElementById('hud-front-val'),
      hudRearVal: document.getElementById('hud-rear-val'),
      hudSizeVal: document.getElementById('hud-size-val'),
      queueDisplayStrip: document.getElementById('queue-display-strip'),

      // Modals
      modalHtp: document.getElementById('modal-how-to-play'),
      btnCloseHtp: document.getElementById('btn-close-htp'),
      btnStartFromModal: document.getElementById('btn-start-from-modal'),

      modalGameOver: document.getElementById('modal-game-over'),
      goFinalScore: document.getElementById('go-final-score'),
      goTicketsSold: document.getElementById('go-tickets-sold'),
      goCustomersLeft: document.getElementById('go-customers-left'),
      goTimeElapsed: document.getElementById('go-time-elapsed'),
      btnRestartGo: document.getElementById('btn-restart-go'),
      btnHomeGo: document.getElementById('btn-home-go'),

      modalVictory: document.getElementById('modal-victory'),
      vicFinalScore: document.getElementById('vic-final-score'),
      vicTicketsSold: document.getElementById('vic-tickets-sold'),
      vicLivesLeft: document.getElementById('vic-lives-left'),
      vicTimeElapsed: document.getElementById('vic-time-elapsed'),
      btnRestartVic: document.getElementById('btn-restart-vic'),
      btnHomeVic: document.getElementById('btn-home-vic'),

      // Confetti canvas
      confettiCanvas: document.getElementById('confetti-canvas')
    };

    // Confetti Animation Controller
    this.confettiAnim = new ConfettiController(this.dom.confettiCanvas);

    // Bind Event Handlers
    this.initEventListeners();
  }

  /**
   * Initializes all click and UI event listeners
   */
  initEventListeners() {
    this.dom.btnPlayGame.addEventListener('click', () => this.startGame());
    this.dom.btnHowToPlay.addEventListener('click', () => this.openHowToPlay());
    this.dom.btnCloseHtp.addEventListener('click', () => this.closeHowToPlay());
    this.dom.btnStartFromModal.addEventListener('click', () => {
      this.closeHowToPlay();
      this.startGame();
    });

    this.dom.btnHomeExit.addEventListener('click', () => this.showHomeScreen());
    this.dom.btnToggleSound.addEventListener('click', () => this.toggleSound());

    // Restart Buttons
    this.dom.btnRestartGo.addEventListener('click', () => {
      this.hideModal(this.dom.modalGameOver);
      this.startGame();
    });
    this.dom.btnHomeGo.addEventListener('click', () => {
      this.hideModal(this.dom.modalGameOver);
      this.showHomeScreen();
    });

    this.dom.btnRestartVic.addEventListener('click', () => {
      this.confettiAnim.stop();
      this.hideModal(this.dom.modalVictory);
      this.startGame();
    });
    this.dom.btnHomeVic.addEventListener('click', () => {
      this.confettiAnim.stop();
      this.hideModal(this.dom.modalVictory);
      this.showHomeScreen();
    });

    // Option Clicks
    this.dom.optionsContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.option-btn');
      if (!btn || this.isProcessingTurn) return;
      const selectedIndex = parseInt(btn.dataset.index, 10);
      this.handleAnswerSelection(selectedIndex, btn);
    });
  }

  /**
   * Sound toggle logic
   */
  toggleSound() {
    this.sound.muted = !this.sound.muted;
    this.dom.soundIcon.textContent = this.sound.muted ? '🔇' : '🔊';
    this.dom.btnToggleSound.title = this.sound.muted ? 'Unmute Sound' : 'Mute Sound';
    if (!this.sound.muted) {
      this.sound.playTone(600, 'sine', 0.1, 0.2);
    }
  }

  /**
   * Screen Transitions
   */
  showScreen(screenElement) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    screenElement.classList.add('active');
  }

  showHomeScreen() {
    this.stopTimer();
    this.isGameActive = false;
    this.confettiAnim.stop();
    this.hideAllModals();
    this.showScreen(this.dom.screenHome);
  }

  openHowToPlay() {
    this.dom.modalHtp.classList.remove('hidden');
    this.sound.playTone(480, 'sine', 0.1);
  }

  closeHowToPlay() {
    this.dom.modalHtp.classList.add('hidden');
  }

  hideModal(modalEl) {
    modalEl.classList.add('hidden');
  }

  hideAllModals() {
    this.dom.modalHtp.classList.add('hidden');
    this.dom.modalGameOver.classList.add('hidden');
    this.dom.modalVictory.classList.add('hidden');
  }

  /**
   * Starts a brand new game session
   */
  startGame() {
    this.sound.init();
    this.sound.playTone(550, 'sine', 0.15, 0.2);

    // Reset core stats
    this.score = 0;
    this.ticketsSold = 0;
    this.lives = 3;
    this.timerSeconds = 0;
    this.questionCounter = 0;
    this.usedQuestionIndices.clear();
    this.isProcessingTurn = false;
    this.isGameActive = true;

    // Reset modals and confetti
    this.hideAllModals();
    this.confettiAnim.stop();

    // Populate Queue with at least 10 customers
    this.initializeCustomerQueue();

    // Update Scoreboard UI
    this.updateScoreboard();
    this.renderLives();
    this.startTimer();

    // Transition to game screen
    this.showScreen(this.dom.screenGame);

    // Serve the first customer at FRONT of queue
    this.serveNextCustomerInQueue();
  }

  /**
   * Populates the Customer Queue with 10 distinct customers
   */
  initializeCustomerQueue() {
    this.customerQueue.clear();

    // Shuffle archetypes to ensure variety
    const shuffledTemplates = [...CUSTOMER_TEMPLATES].sort(() => 0.5 - Math.random());
    const count = this.initialCustomerCount; // 10 customers

    for (let i = 0; i < count; i++) {
      const template = shuffledTemplates[i % shuffledTemplates.length];
      const customer = {
        id: `cust-${Date.now()}-${i}`,
        name: template.name,
        avatar: template.avatar,
        movie: template.movie,
        ticketCount: template.ticketCount,
        anger: 0 // Starting anger
      };
      // Explicit ENQUEUE operation
      this.customerQueue.enqueue(customer);
    }

    // Refresh queue UI demonstration
    this.renderQueueVisualizer();
  }

  /**
   * Steps the next customer up to the front counter window
   */
  serveNextCustomerInQueue() {
    if (this.customerQueue.isEmpty()) {
      this.handleGameWin();
      return;
    }

    // Inspect the customer at the FRONT of the queue without removing yet (PEEK)
    this.currentCustomer = this.customerQueue.peek();
    this.currentAnger = this.currentCustomer.anger || 0;

    // Reset Anger Meter to customer's anger
    this.updateAngerMeter(this.currentAnger);

    // Update Customer Display
    this.dom.customerAvatar.textContent = this.currentCustomer.avatar;
    this.dom.customerName.textContent = this.currentCustomer.name;
    this.dom.customerMovie.textContent = `${this.currentCustomer.movie} (${this.currentCustomer.ticketCount} tickets)`;
    this.dom.customerMoodBadge.textContent = '😊';

    // Dialogue
    this.setCustomerDialogue(
      `"Hi there! I'd like ${this.currentCustomer.ticketCount} ticket(s) for '${this.currentCustomer.movie}'. Answer my DSA challenge to sell them to me!"`
    );

    // Reset Ticket Dispenser state
    this.dom.animatedTicket.classList.remove('dispensed');
    this.dom.dispenserLight.className = 'dispenser-light';

    // Load a DSA question
    this.loadNextQuestion();

    // Update Queue Visualizer HUD
    this.renderQueueVisualizer();
  }

  /**
   * Sets customer speech dialogue
   */
  setCustomerDialogue(text) {
    this.dom.customerDialogue.textContent = text;
    this.dom.speechBubble.style.transform = 'scale(1.02)';
    setTimeout(() => {
      this.dom.speechBubble.style.transform = 'scale(1)';
    }, 200);
  }

  /**
   * Loads a random DSA MCQ question without repeating recently used ones
   */
  loadNextQuestion() {
    this.hideFeedbackBox();

    // If all questions used, reset tracker
    if (this.usedQuestionIndices.size >= this.questionBank.length) {
      this.usedQuestionIndices.clear();
    }

    // Find an unused question
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * this.questionBank.length);
    } while (this.usedQuestionIndices.has(randomIndex));

    this.usedQuestionIndices.add(randomIndex);
    this.currentQuestion = this.questionBank[randomIndex];
    this.questionCounter++;

    // Populate question card
    this.dom.questionTopic.textContent = `Topic: ${this.currentQuestion.topic}`;
    this.dom.questionTracker.textContent = this.questionCounter;
    this.dom.questionText.textContent = this.currentQuestion.question;

    // Render 4 option buttons
    const optionLetters = ['A', 'B', 'C', 'D'];
    const optionBtns = this.dom.optionsContainer.querySelectorAll('.option-btn');

    optionBtns.forEach((btn, idx) => {
      btn.className = 'option-btn';
      btn.disabled = false;
      btn.dataset.index = idx;
      btn.querySelector('.opt-letter').textContent = optionLetters[idx];
      btn.querySelector('.opt-text').textContent = this.currentQuestion.options[idx];
    });
  }

  /**
   * Handles user's option click
   */
  handleAnswerSelection(selectedIndex, clickedBtn) {
    if (this.isProcessingTurn || !this.isGameActive) return;
    this.isProcessingTurn = true;

    // Disable all options immediately to prevent double clicks
    const allBtns = this.dom.optionsContainer.querySelectorAll('.option-btn');
    allBtns.forEach(btn => btn.disabled = true);

    const isCorrect = selectedIndex === this.currentQuestion.correct;

    if (isCorrect) {
      this.handleCorrectAnswer(clickedBtn);
    } else {
      this.handleWrongAnswer(clickedBtn);
    }
  }

  /**
   * Logic for a Correct Answer
   */
  handleCorrectAnswer(clickedBtn) {
    clickedBtn.classList.add('correct');
    this.sound.playCorrect();

    // Update stats: +10 points & +1 ticket sold
    this.score += 10;
    this.ticketsSold += this.currentCustomer.ticketCount;
    this.updateScoreboard();

    // Trigger Ticket Dispenser Animation
    this.dom.dispenserLight.className = 'dispenser-light green';
    this.dom.animatedTicket.classList.add('dispensed');
    setTimeout(() => this.sound.playTicketStamp(), 250);

    // Customer Mood: Happy
    this.dom.customerMoodBadge.textContent = '🤩';
    this.setCustomerDialogue(`"Brilliant! That's correct! Thank you so much for the tickets!"`);

    // Show educational feedback
    this.showFeedbackBox(
      true,
      `Correct! +10 Points`,
      this.currentQuestion.explanation,
      `Serving customer & dequeuing...`
    );

    // Animate removal from Front of Queue
    const frontCard = this.dom.queueDisplayStrip.querySelector('.customer-queue-card.is-front');
    if (frontCard) {
      frontCard.classList.add('dequeuing');
    }

    // Wait for animation, then DEQUEUE customer and advance
    setTimeout(() => {
      // Formal DEQUEUE operation
      this.customerQueue.dequeue();

      // Check remaining
      this.updateScoreboard();
      this.renderQueueVisualizer();

      if (this.customerQueue.isEmpty()) {
        this.handleGameWin();
      } else {
        this.isProcessingTurn = false;
        this.serveNextCustomerInQueue();
      }
    }, 1400);
  }

  /**
   * Logic for a Wrong Answer
   */
  handleWrongAnswer(clickedBtn) {
    clickedBtn.classList.add('wrong');

    // Highlight the correct option in green so the player learns
    const correctBtn = this.dom.optionsContainer.querySelector(
      `[data-index="${this.currentQuestion.correct}"]`
    );
    if (correctBtn) {
      correctBtn.classList.add('correct');
    }

    // Increase customer anger by 50%
    this.currentAnger += 50;
    this.updateAngerMeter(this.currentAnger);

    if (this.currentAnger < 100) {
      // 50% Anger Warning
      this.sound.playWrong();
      setTimeout(() => this.sound.playAngerWarning(), 200);

      this.dom.customerMoodBadge.textContent = '😠';
      this.setCustomerDialogue(`"Wrong answer! My anger is at 50%! Answer another question or I'm walking out!"`);

      this.showFeedbackBox(
        false,
        `Incorrect! Anger +50%`,
        this.currentQuestion.explanation,
        `Customer giving you 1 more chance...`
      );

      // Offer one more chance with a new question
      setTimeout(() => {
        this.isProcessingTurn = false;
        this.loadNextQuestion();
      }, 2000);

    } else {
      // 100% Anger: Customer storms off! Lose 1 Life!
      this.sound.playWrong();
      setTimeout(() => this.sound.playLifeLost(), 250);

      this.dom.customerMoodBadge.textContent = '😡';
      this.setCustomerDialogue(`"Unacceptable! 100% Anger reached! I'm leaving this cinema immediately!"`);

      // Player loses 1 Life
      this.lives = Math.max(0, this.lives - 1);
      this.renderLives();

      this.showFeedbackBox(
        false,
        `Customer Walkout! 💔 1 Life Lost`,
        this.currentQuestion.explanation,
        `Customer leaving queue...`
      );

      // Customer stormed off -> DEQUEUE
      const frontCard = this.dom.queueDisplayStrip.querySelector('.customer-queue-card.is-front');
      if (frontCard) {
        frontCard.classList.add('dequeuing');
      }

      setTimeout(() => {
        // Formal DEQUEUE operation
        this.customerQueue.dequeue();
        this.updateScoreboard();
        this.renderQueueVisualizer();

        // Check if game over
        if (this.lives <= 0) {
          this.handleGameOver();
        } else if (this.customerQueue.isEmpty()) {
          this.handleGameWin();
        } else {
          this.isProcessingTurn = false;
          this.serveNextCustomerInQueue();
        }
      }, 1600);
    }
  }

  /**
   * Updates the Anger Meter UI (0%, 50%, 100%)
   */
  updateAngerMeter(pct) {
    this.dom.angerBarFill.style.width = `${pct}%`;
    this.dom.angerPercentage.textContent = `${pct}%`;

    if (pct === 0) {
      this.dom.angerBarFill.style.background = '#10b981';
      this.dom.angerPercentage.style.color = '#10b981';
      this.dom.angerStatusText.textContent = 'Customer is calm & eager to purchase tickets.';
    } else if (pct === 50) {
      this.dom.angerBarFill.style.background = '#f59e0b';
      this.dom.angerPercentage.style.color = '#f59e0b';
      this.dom.angerStatusText.textContent = '⚠️ Customer is annoyed! One more mistake and they leave!';
    } else {
      this.dom.angerBarFill.style.background = '#ef4444';
      this.dom.angerPercentage.style.color = '#ef4444';
      this.dom.angerStatusText.textContent = '🚨 Maximum anger (100%)! Customer is walking out!';
    }
  }

  /**
   * Displays the answer explanation banner
   */
  showFeedbackBox(isSuccess, title, explanation, actionNote) {
    this.dom.feedbackBox.className = `feedback-box ${isSuccess ? 'correct-box' : 'wrong-box'}`;
    this.dom.feedbackIcon.textContent = isSuccess ? '✅' : '❌';
    this.dom.feedbackTitle.textContent = title;
    this.dom.feedbackExplanation.textContent = explanation;
    const pill = this.dom.feedbackBox.querySelector('.auto-proceed-pill');
    if (pill) {
      pill.textContent = actionNote;
    }
  }

  hideFeedbackBox() {
    this.dom.feedbackBox.className = 'feedback-box hidden';
  }

  /**
   * Updates Scoreboard stats
   */
  updateScoreboard() {
    this.dom.scoreDisplay.textContent = this.score;
    this.dom.ticketsDisplay.textContent = this.ticketsSold;
    this.dom.customersLeftDisplay.textContent = this.customerQueue.size();
  }

  /**
   * Renders the 3 hearts for player lives
   */
  renderLives() {
    const hearts = this.dom.livesDisplay.querySelectorAll('.heart');
    hearts.forEach((heart, index) => {
      if (index < this.lives) {
        heart.classList.remove('lost');
        heart.textContent = '❤️';
      } else {
        heart.classList.add('lost');
        heart.textContent = '💔';
      }
    });
  }

  /**
   * Renders the visual Customer Queue (FIFO Demonstration)
   */
  renderQueueVisualizer() {
    const queueItems = this.customerQueue.display();
    const size = queueItems.length;

    // Update HUD
    this.dom.hudSizeVal.textContent = size;
    if (size > 0) {
      this.dom.hudFrontVal.textContent = `Index 0 (${queueItems[0].name.split(' ')[0]})`;
      this.dom.hudRearVal.textContent = `Index ${size - 1} (${queueItems[size - 1].name.split(' ')[0]})`;
    } else {
      this.dom.hudFrontVal.textContent = 'Empty';
      this.dom.hudRearVal.textContent = 'Empty';
    }

    // Render customer cards in FIFO order
    this.dom.queueDisplayStrip.innerHTML = '';

    if (size === 0) {
      const emptyMsg = document.createElement('div');
      emptyMsg.style.cssText = 'color: #94a3b8; font-style: italic; padding: 10px; width: 100%; text-align: center;';
      emptyMsg.textContent = 'No customers remaining in queue. All served!';
      this.dom.queueDisplayStrip.appendChild(emptyMsg);
      return;
    }

    queueItems.forEach((customer, index) => {
      const card = document.createElement('div');
      card.className = 'customer-queue-card';

      const isFront = index === 0;
      const isRear = index === size - 1;

      if (isFront) card.classList.add('is-front');
      if (isRear) card.classList.add('is-rear');

      // Badges
      let badgeHtml = '';
      if (isFront) {
        badgeHtml = `<span class="queue-pos-badge">FRONT</span>`;
      } else if (isRear) {
        badgeHtml = `<span class="queue-pos-badge rear-badge">REAR</span>`;
      }

      card.innerHTML = `
        <span class="card-index">[${index}]</span>
        ${badgeHtml}
        <span class="queue-card-avatar">${customer.avatar}</span>
        <span class="queue-card-name" title="${customer.name}">${customer.name}</span>
        <span class="queue-card-ticket">${customer.ticketCount} tix</span>
      `;

      this.dom.queueDisplayStrip.appendChild(card);
    });
  }

  /**
   * Game Timer Logic
   */
  startTimer() {
    this.stopTimer();
    this.timerSeconds = 0;
    this.dom.timerDisplay.textContent = '00:00';

    this.timerInterval = setInterval(() => {
      this.timerSeconds++;
      const mins = String(Math.floor(this.timerSeconds / 60)).padStart(2, '0');
      const secs = String(this.timerSeconds % 60).padStart(2, '0');
      this.dom.timerDisplay.textContent = `${mins}:${secs}`;
    }, 1000);
  }

  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  getTimeFormatted() {
    const mins = String(Math.floor(this.timerSeconds / 60)).padStart(2, '0');
    const secs = String(this.timerSeconds % 60).padStart(2, '0');
    return `${mins}:${secs}`;
  }

  /**
   * Triggered when lives reach 0
   */
  handleGameOver() {
    this.isGameActive = false;
    this.stopTimer();
    this.sound.playGameOver();

    // Populate Game Over modal stats
    this.dom.goFinalScore.textContent = this.score;
    this.dom.goTicketsSold.textContent = this.ticketsSold;
    this.dom.goCustomersLeft.textContent = this.customerQueue.size();
    this.dom.goTimeElapsed.textContent = this.getTimeFormatted();

    this.dom.modalGameOver.classList.remove('hidden');
  }

  /**
   * Triggered when all customers are served and lives remain
   */
  handleGameWin() {
    this.isGameActive = false;
    this.stopTimer();
    this.sound.playVictory();

    // Populate Victory modal stats
    this.dom.vicFinalScore.textContent = this.score;
    this.dom.vicTicketsSold.textContent = this.ticketsSold;
    this.dom.vicLivesLeft.textContent = '❤️'.repeat(this.lives);
    this.dom.vicTimeElapsed.textContent = this.getTimeFormatted();

    // Start celebration confetti
    this.confettiAnim.start();

    this.dom.modalVictory.classList.remove('hidden');
  }
}

/* ==========================================================================
   6. VICTORY CONFETTI CONTROLLER (Canvas particle physics)
   ========================================================================== */
class ConfettiController {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.animationId = null;
    this.colors = ['#ffd700', '#f59e0b', '#3b82f6', '#9333ea', '#10b981', '#ec4899', '#38bdf8'];

    window.addEventListener('resize', () => this.resize());
    this.resize();
  }

  resize() {
    if (!this.canvas) return;
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  start() {
    this.resize();
    this.particles = [];
    const count = 120;
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * -this.canvas.height,
        size: Math.random() * 8 + 4,
        color: this.colors[Math.floor(Math.random() * this.colors.length)],
        speedY: Math.random() * 3 + 2,
        speedX: Math.random() * 2 - 1,
        rotation: Math.random() * 360,
        rotSpeed: Math.random() * 6 - 3
      });
    }

    if (!this.animationId) {
      this.loop();
    }
  }

  stop() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
    if (this.ctx && this.canvas) {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }

  loop() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.particles.forEach(p => {
      p.y += p.speedY;
      p.x += p.speedX;
      p.rotation += p.rotSpeed;

      if (p.y > this.canvas.height) {
        p.y = -10;
        p.x = Math.random() * this.canvas.width;
      }

      this.ctx.save();
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate((p.rotation * Math.PI) / 180);
      this.ctx.fillStyle = p.color;
      this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      this.ctx.restore();
    });

    this.animationId = requestAnimationFrame(() => this.loop());
  }
}

/* ==========================================================================
   7. INITIALIZATION ON DOM READY
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  window.ticketGame = new TicketCounterGame();
});
