const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');
const connectDB = require('./config/db');
const bcrypt = require('bcryptjs');

dotenv.config();
connectDB();

const importData = async () => {
  try {
    await User.deleteMany();
    await Product.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const hashPwd = await bcrypt.hash('123456', salt);

    const createdUsers = await User.insertMany([
      { name: 'Admin User', email: 'admin@example.com', password: hashPwd, role: 'admin' },
      { name: 'Test User', email: 'test@example.com', password: hashPwd, role: 'user' }
    ]);

    const adminUser = createdUsers[0]._id;

    const sampleProducts = [
      {
        user: adminUser,
        title: 'Premium Arabica Beans',
        image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600',
        description: 'Smooth and bold Arabica.',
        roast: 'Medium Roast',
        origin: 'Colombia',
        price: 499,
        category: 'bestseller',
        rating: 4.5,
        numReviews: 12
      },
      {
        user: adminUser,
        title: 'Ratnagiri Estate',
        image: 'https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&w=300&q=80',
        description: 'Notes of Dried Plum, Raisin, Cocoa.',
        roast: 'Dark Roast',
        origin: 'India',
        price: 450,
        category: 'trending',
        rating: 4.8,
        numReviews: 24
      },
      {
        user: adminUser,
        title: 'Ethiopian Yirgacheffe',
        image: 'https://images.unsplash.com/photo-1611162458324-aae1eb4129a4?auto=format&fit=crop&w=300&q=80',
        description: 'Floral with citrus notes. A delicate and complex light roast perfect for pour-over.',
        roast: 'Light Roast',
        origin: 'Ethiopia',
        price: 520,
        category: 'featured',
        rating: 4.9,
        numReviews: 8
      },
      {
        user: adminUser,
        title: 'Colombian Supremo',
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=300&q=80',
        description: 'Sweet and smooth with caramel sweetness and nutty undertones.',
        roast: 'Medium Roast',
        origin: 'Colombia',
        price: 600,
        category: 'bestseller',
        rating: 4.2,
        numReviews: 15
      },
      {
        user: adminUser,
        title: 'Sumatra Mandheling',
        image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=300&q=80',
        description: 'Earthy and robust with a syrupy body and low acidity.',
        roast: 'Dark Roast',
        origin: 'Indonesia',
        price: 550,
        category: 'trending',
        rating: 4.6,
        numReviews: 32
      },
      {
        user: adminUser,
        title: 'Guatemala Antigua',
        image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=300&q=80',
        description: 'Spicy and complex with notes of cocoa and a velvety texture.',
        roast: 'Medium-Dark Roast',
        origin: 'Guatemala',
        price: 580,
        category: 'featured',
        rating: 4.7,
        numReviews: 19
      },
      {
        user: adminUser,
        title: 'Costa Rica Tarrazu',
        image: 'https://images.unsplash.com/photo-1610632380989-680fe06591ea?auto=format&fit=crop&w=300&q=80',
        description: 'Bright and clean with honey-like sweetness and a crisp finish.',
        roast: 'Light Roast',
        origin: 'Costa Rica',
        price: 510,
        category: 'trending',
        rating: 4.4,
        numReviews: 14
      },
      {
        user: adminUser,
        title: 'Decaf House Blend',
        image: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=300&q=80',
        description: 'All the rich, chocolatey flavor without the caffeine jitter. Perfect for evening.',
        roast: 'Medium Roast',
        origin: 'Blend',
        price: 400,
        category: 'bestseller',
        rating: 4.1,
        numReviews: 54
      }
    ];

    await Product.insertMany(sampleProducts);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
}

importData();
