window.quizData = window.quizData || {};

window.quizData.english = [
    // Vocabulary: Family Members
    { q: 'Who is she? (¿Quién es ella?)', g: '👩', options: ['She is my father', 'She is my mother', 'She is my brother', 'She is my grandpa'], correct: 1 },
    { q: 'Who is he? (¿Quién es él?)', g: '👨', options: ['He is my sister', 'He is my baby', 'He is my father', 'He is my grandma'], correct: 2 },
    { q: 'Who is he? (¿Quién es él?)', g: '👦', options: ['He is my brother', 'He is my mother', 'He is my sister', 'He is my aunt'], correct: 0 },
    { q: 'Who is she? (¿Quién es ella?)', g: '👧', options: ['She is my uncle', 'She is my brother', 'She is my father', 'She is my sister'], correct: 3 },
    { q: 'Who is he? (¿Quién es él?)', g: '👴', options: ['He is my grandma', 'He is my grandpa', 'He is my sister', 'He is my baby'], correct: 1 },
    
    // Identifying Animals
    { q: 'What animal is this?', g: '🐶', options: ['It is a cat', 'It is a bird', 'It is a dog', 'It is a fish'], correct: 2 },
    { q: 'What animal is this?', g: '🐱', options: ['It is a monkey', 'It is a cat', 'It is a cow', 'It is a pig'], correct: 1 },
    { q: 'What animal is this?', g: '🦁', options: ['It is a lion', 'It is a tiger', 'It is a bear', 'It is a horse'], correct: 0 },
    { q: 'What animal is this?', g: '🐘', options: ['It is a mouse', 'It is a snake', 'It is an elephant', 'It is a turtle'], correct: 2 },
    { q: 'What animal is this?', g: '🐒', options: ['It is a frog', 'It is a duck', 'It is a monkey', 'It is a dog'], correct: 2 },
    
    // Grammar: Verb To Be
    { q: 'I ___ a student.', g: '👦', options: ['am', 'is', 'are', 'be'], correct: 0 },
    { q: 'She ___ my mother.', g: '👩', options: ['am', 'is', 'are', 'be'], correct: 1 },
    { q: 'They ___ my brothers.', g: '👦👦', options: ['am', 'is', 'are', 'be'], correct: 2 },
    { q: 'It ___ a dog.', g: '🐶', options: ['am', 'is', 'are', 'be'], correct: 1 },
    { q: 'You ___ my friend.', g: '🤝', options: ['am', 'is', 'are', 'be'], correct: 2 },
    
    // Grammar: Present Simple
    { q: 'Monkeys ___ bananas.', g: '🐒🍌', options: ['eats', 'eat', 'eating', 'ate'], correct: 1 },
    { q: 'A dog ___ "woof".', g: '🐶', options: ['say', 'says', 'saying', 'said'], correct: 1 },
    { q: 'Fish ___ in the water.', g: '🐟🌊', options: ['swim', 'swims', 'swimming', 'swam'], correct: 0 },
    { q: 'Birds ___ in the sky.', g: '🐦☁️', options: ['fly', 'flies', 'flying', 'flew'], correct: 0 },
    { q: 'I ___ my family.', g: '👨‍👩‍👧‍👦❤️', options: ['loves', 'love', 'loving', 'loved'], correct: 1 },
    
    // Language function: Asking/Answering about family
    { q: 'Who is she?', g: '👩', options: ['Yes, she is', 'He is my father', 'She is my mother', 'No, they are not'], correct: 2 },
    { q: 'How old are you?', g: '🎂', options: ['I am 7 years old', 'I am fine', 'Yes, I am', 'My name is Tom'], correct: 0 },
    { q: 'Is he your brother?', g: '👦', options: ['Yes, she is', 'Yes, he is', 'Yes, they are', 'Yes, I am'], correct: 1 },
    { q: 'What is his name?', g: '🏷️👦', options: ['Her name is Ana', 'My name is Tom', 'His name is Leo', 'Yes, he is'], correct: 2 },
    { q: 'Are they your parents?', g: '👫', options: ['Yes, they are', 'Yes, he is', 'Yes, she is', 'Yes, I am'], correct: 0 },
    
    // Question Words: What / Where
    { q: '___ is the cat? It is in the house.', g: '🐱🏠', options: ['What', 'Where', 'Who', 'How'], correct: 1 },
    { q: '___ is that? It is a lion.', g: '🦁', options: ['Where', 'Who', 'What', 'How'], correct: 2 },
    { q: '___ is the dog? It is in the park.', g: '🐶🌳', options: ['Who', 'What', 'Where', 'When'], correct: 2 },
    { q: '___ do monkeys eat? Bananas!', g: '🐒🍌', options: ['Where', 'What', 'Who', 'Why'], correct: 1 },
    { q: '___ is your father? He is at work.', g: '👨🏢', options: ['What', 'Who', 'Where', 'How'], correct: 2 },
    
    // Animal Habitats
    { q: 'Where does a fish live?', g: '🐟🌊', options: ['In a tree', 'In the water', 'In the desert', 'On a farm'], correct: 1 },
    { q: 'Where does a monkey live?', g: '🐒🌴', options: ['In the jungle', 'In the ocean', 'In the house', 'In the snow'], correct: 0 },
    { q: 'Where does a cow live?', g: '🐮🏡', options: ['In a tree', 'In the jungle', 'On a farm', 'In the city'], correct: 2 },
    { q: 'Where does a bird live?', g: '🐦🌳', options: ['In the water', 'In a tree', 'Underground', 'In a house'], correct: 1 },
    { q: 'Where does a camel live?', g: '🐫🏜️', options: ['In the jungle', 'In the desert', 'In the snow', 'In the river'], correct: 1 },
    
    // Animal Families (Babies)
    { q: 'What is a baby dog called?', g: '🐶🍼', options: ['Kitten', 'Calf', 'Puppy', 'Cub'], correct: 2 },
    { q: 'What is a baby cat called?', g: '🐱🍼', options: ['Puppy', 'Kitten', 'Foal', 'Chick'], correct: 1 },
    { q: 'What is a baby cow called?', g: '🐮🍼', options: ['Calf', 'Lamb', 'Piglet', 'Puppy'], correct: 0 },
    { q: 'What is a baby sheep called?', g: '🐑🍼', options: ['Cub', 'Chick', 'Kitten', 'Lamb'], correct: 3 },
    { q: 'What is a baby chicken called?', g: '🐔🍼', options: ['Chick', 'Puppy', 'Calf', 'Lamb'], correct: 0 }
];
