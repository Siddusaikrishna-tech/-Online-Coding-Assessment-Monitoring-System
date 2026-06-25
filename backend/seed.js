const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Question = require('./models/Question');
const connectDB = require('./config/db');

dotenv.config();

const questions = [
  {
    title: 'Two Sum',
    description: 'Given an array of integers nums and an integer target, return indices of the two numbers that add up to target.',
    difficulty: 'Easy',
    example: 'Input: nums = [2,7,11,15], target = 9\nOutput: [0,1]'
  },
  {
    title: 'Reverse String',
    description: 'Write a function that reverses a string. The input string is given as an array of characters s.',
    difficulty: 'Easy',
    example: 'Input: s = [\"h\",\"e\",\"l\",\"l\",\"o\"]\nOutput: [\"o\",\"l\",\"l\",\"e\",\"h\"]'
  },
  {
    title: 'Valid Parentheses',
    description: 'Given a string s containing just the characters \"(\", \")\", \"{\", \"}\", \"[\", and \"]\", determine if the input string is valid.',
    difficulty: 'Medium',
    example: 'Input: s = \"()[]{}\"\nOutput: true'  },
  {
    title: 'Merge Two Sorted Lists',
    description: 'Merge two sorted linked lists and return it as a sorted list. The list should be made by splicing together the nodes of the first two lists.',
    difficulty: 'Easy',
    example: 'Input: l1 = [1,2,4], l2 = [1,3,4]\nOutput: [1,1,2,3,4,4]'
  },
  {
    title: 'First Unique Character in a String',
    description: 'Given a string s, find the first non-repeating character in it and return its index. If it does not exist, return -1.',
    difficulty: 'Easy',
    example: 'Input: s = "leetcode"\nOutput: 0'  }
];

const seedData = async () => {
  await connectDB();

  const existing = await User.findOne({ email: 'admin@example.com' });
  if (!existing) {
    const hashed = await bcrypt.hash('admin123', 10);
    await User.create({ name: 'Admin User', email: 'admin@example.com', password: hashed, role: 'admin' });
    console.log('Admin user created: admin@example.com / admin123');
  }

  for (const question of questions) {
    await Question.updateOne(
      { title: question.title },
      { $setOnInsert: question },
      { upsert: true }
    );
  }

  console.log('Questions seeded or updated');
  console.log('Seed complete');
  process.exit(0);
};

seedData().catch((error) => {
  console.error(error);
  process.exit(1);
});
