// 32 questions. Question 9 is the exact one from the reference screenshot.
const raw = [
  ['Binary Number System', 'Which number system is used internally by computers?', ['Decimal', 'Binary', 'Octal', 'Hexadecimal']],
  ['Data Structure: Stack', 'Which principle does a stack follow?', ['FIFO', 'LIFO', 'Random access', 'Priority based']],
  ['Data Structure: Queue', 'Which principle does a queue follow?', ['LIFO', 'FIFO', 'Last in, first out', 'Random order']],
  ['Time Complexity', 'What is the time complexity of binary search on a sorted array of n elements?', ['O(n)', 'O(n log n)', 'O(log n)', 'O(1)']],
  ['Operating System Basics', 'Which of the following is the main function of an operating system?', ['Compile programs', 'Manage hardware and software resources', 'Design web pages', 'Create databases']],
  ['Computer Memory', 'Which memory is volatile in nature?', ['ROM', 'Hard disk', 'RAM', 'Flash drive']],
  ['Networking: Protocols', 'Which protocol is used to load web pages securely?', ['FTP', 'HTTP', 'HTTPS', 'SMTP']],
  ['Database: SQL', 'Which SQL command is used to retrieve data from a table?', ['INSERT', 'SELECT', 'UPDATE', 'DELETE']],
  ['System Shown', 'The dynamic aspects related to a system are shown with the help of:', ['sequence diagrams', 'interaction diagrams', 'deployment diagrams', 'use case diagrams']],
  ['Sorting Algorithms', 'Which sorting algorithm has the best average-case time complexity among these?', ['Bubble sort', 'Insertion sort', 'Merge sort', 'Selection sort']],
  ['Object Oriented Programming', 'Which OOP concept allows a class to acquire properties of another class?', ['Encapsulation', 'Inheritance', 'Polymorphism', 'Abstraction']],
  ['Process vs Thread', 'Which statement about threads is correct?', ['Threads of a process share the same address space', 'Threads never share memory', 'A thread is larger than a process', 'Threads cannot run concurrently']],
  ['Deadlock', 'Which of the following is NOT a necessary condition for deadlock?', ['Mutual exclusion', 'Hold and wait', 'Preemption', 'Circular wait']],
  ['OSI Model', 'Which layer of the OSI model is responsible for routing packets?', ['Data link layer', 'Network layer', 'Transport layer', 'Session layer']],
  ['IP Addressing', 'How many bits are there in an IPv4 address?', ['16', '32', '64', '128']],
  ['Database Keys', 'Which key uniquely identifies each record in a table?', ['Foreign key', 'Primary key', 'Composite attribute', 'Secondary index']],
  ['Normalization', 'Normalization in a database is used to:', ['Increase data redundancy', 'Reduce data redundancy', 'Delete tables', 'Encrypt data']],
  ['Linked List', 'What is the time complexity of inserting a node at the head of a singly linked list?', ['O(1)', 'O(n)', 'O(log n)', 'O(n^2)']],
  ['Trees', 'In a binary tree, the maximum number of nodes at level k (root at level 0) is:', ['k', '2k', '2^k', 'k^2']],
  ['Graph Traversal', 'Which data structure is used in Breadth First Search (BFS)?', ['Stack', 'Queue', 'Heap', 'Array only']],
  ['Hashing', 'What is a collision in hashing?', ['Two keys mapping to the same index', 'A key not found in the table', 'A table that is empty', 'A hash function that fails to compile']],
  ['Recursion', 'Every recursive function must have:', ['A loop', 'A base case', 'A global variable', 'A pointer']],
  ['Compilers', 'Which phase of a compiler checks the grammar of the source code?', ['Lexical analysis', 'Syntax analysis', 'Code generation', 'Optimization']],
  ['CPU Scheduling', 'Which scheduling algorithm may cause starvation?', ['Round robin', 'First come first served', 'Priority scheduling', 'None of these']],
  ['Virtual Memory', 'Which technique allows a program larger than physical memory to run?', ['Caching', 'Paging / virtual memory', 'Spooling', 'Buffering']],
  ['Boolean Algebra', 'What is the output of an XOR gate when both inputs are 1?', ['0', '1', 'Undefined', 'High impedance']],
  ['Software Engineering', 'Which model of software development is also known as the linear sequential model?', ['Spiral model', 'Waterfall model', 'Agile model', 'Prototype model']],
  ['Version Control', 'Which command is used to create a copy of a Git repository?', ['git init', 'git clone', 'git commit', 'git merge']],
  ['Web Basics', 'Which language is used to define the structure of a web page?', ['CSS', 'HTML', 'SQL', 'Python']],
  ['Cryptography', 'Which of the following is an asymmetric encryption algorithm?', ['AES', 'DES', 'RSA', 'RC4']],
  ['ACID Properties', 'In ACID properties of transactions, the letter "D" stands for:', ['Dependency', 'Durability', 'Distribution', 'Deadlock']],
  ['Cloud Computing', 'Which of the following is a cloud service model?', ['SaaS', 'SMTP', 'SSL', 'SNMP']],
];

export const questions = raw.map(([title, description, options], i) => ({
  id: i + 1,
  title,
  description,
  options,
}));

export const TOTAL = questions.length; // 32
