import type { QuoteCategory } from '../types'

interface Quote {
  text: string
  author: string
  category: QuoteCategory
}

export const quotes: Quote[] = [
  { text: 'The only way to do great work is to love what you do.', author: 'Steve Jobs', category: 'motivation' },
  { text: 'Innovation distinguishes between a leader and a follower.', author: 'Steve Jobs', category: 'motivation' },
  { text: 'The future belongs to those who believe in the beauty of their dreams.', author: 'Eleanor Roosevelt', category: 'motivation' },
  { text: 'It is during our darkest moments that we must focus to see the light.', author: 'Aristotle', category: 'classic' },
  { text: 'The best time to plant a tree was 20 years ago. The second best time is now.', author: 'Chinese Proverb', category: 'motivation' },
  { text: 'Your time is limited, don\'t waste it living someone else\'s life.', author: 'Steve Jobs', category: 'motivation' },
  { text: 'If you look at what you have in life, you\'ll always have more.', author: 'Oprah Winfrey', category: 'motivation' },
  { text: 'Life is either a daring adventure or nothing at all.', author: 'Helen Keller', category: 'classic' },
  { text: 'You must be the change you wish to see in the world.', author: 'Mahatma Gandhi', category: 'classic' },
  { text: 'Strive not to be a success, but rather to be of value.', author: 'Albert Einstein', category: 'motivation' },
  { text: 'The only impossible journey is the one you never begin.', author: 'Tony Robbins', category: 'motivation' },
  { text: 'Success is not final, failure is not fatal: it is the courage to continue that counts.', author: 'Winston Churchill', category: 'motivation' },
  { text: 'Believe you can and you\'re halfway there.', author: 'Theodore Roosevelt', category: 'motivation' },
  { text: 'Hardships often prepare ordinary people for an extraordinary destiny.', author: 'C.S. Lewis', category: 'classic' },
  { text: 'First, solve the problem. Then, write the code.', author: 'John Johnson', category: 'programming' },
  { text: 'Experience is the name everyone gives to their mistakes.', author: 'Oscar Wilde', category: 'classic' },
  { text: 'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.', author: 'Martin Fowler', category: 'programming' },
  { text: 'Talk is cheap. Show me the code.', author: 'Linus Torvalds', category: 'programming' },
  { text: 'The best way to predict the future is to invent it.', author: 'Alan Kay', category: 'motivation' },
  { text: 'Software is a great combination between art and engineering.', author: 'Bill Gates', category: 'programming' },
  { text: 'In the middle of difficulty lies opportunity.', author: 'Albert Einstein', category: 'motivation' },
  { text: 'The purpose of our lives is to be happy.', author: 'Dalai Lama', category: 'classic' },
  { text: 'The only source of knowledge is experience.', author: 'Albert Einstein', category: 'classic' },
  { text: 'Do not dwell in the past, do not dream of the future, concentrate the mind on the present moment.', author: 'Buddha', category: 'classic' },
  { text: 'Set your goals ridiculously high and it\'s a failure, you will fail above everyone else\'s success.', author: 'James Cameron', category: 'motivation' },
  { text: 'The mind is everything. What you think you become.', author: 'Buddha', category: 'classic' },
  { text: 'Karmanye Vadhikaraste Ma Phaleshu Kadachana', author: 'Bhagavad Gita', category: 'bhagavad-gita' },
  { text: 'Yoga is the journey of the self, through the self, to the self.', author: 'Bhagavad Gita', category: 'bhagavad-gita' },
  { text: 'Cloud is about how you compute, not where you compute.', author: 'Paul Maritz', category: 'cloud' },
  { text: 'DevOps is not a goal, but a never-ending process of continuous improvement.', author: 'Jez Humble', category: 'devops' },
  { text: 'The most dangerous phrase in the language is: we\'ve always done it this way.', author: 'Grace Hopper', category: 'programming' },
  { text: 'AI is the new electricity.', author: 'Andrew Ng', category: 'ai' },
  { text: 'The real problem is that programmers have spent far too much time worrying about efficiency in the wrong places and at the wrong times; premature optimization is the root of all evil.', author: 'Donald Knuth', category: 'programming' },
  { text: 'Testing leads to failure, and failure leads to understanding.', author: 'Burt Rutan', category: 'motivation' },
  { text: 'Simplicity is the ultimate sophistication.', author: 'Leonardo da Vinci', category: 'classic' },
  { text: 'A business that makes nothing but money is a poor business.', author: 'Henry Ford', category: 'business' },
  { text: 'Your most unhappy customers are your greatest source of learning.', author: 'Bill Gates', category: 'business' },
  { text: 'Kubernetes is not a platform, it\'s a foundation.', author: 'Kelsey Hightower', category: 'devops' },
  { text: 'The cloud is someone else\'s computer.', author: 'Unknown', category: 'cloud' },
  { text: 'Code is like humor. When you have to explain it, it\'s bad.', author: 'Cory House', category: 'programming' },
]

export function getRandomQuote(category?: QuoteCategory): Quote {
  const filtered = category
    ? quotes.filter((q) => q.category === category)
    : quotes
  const fallback: Quote = { text: 'The only way to do great work is to love what you do.', author: 'Steve Jobs', category: 'motivation' }
  if (filtered.length === 0) return fallback
  return filtered[Math.floor(Math.random() * filtered.length)]
}
