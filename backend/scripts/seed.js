const database = require('../config/database');
const bcrypt = require('bcryptjs');

const seedDatabase = async () => {
  try {
    console.log('Seeding database with sample data...');

    // Create admin user
    const adminPassword = await bcrypt.hash('admin123', 10);
    await database.run(
      'INSERT OR IGNORE INTO users (email, password, name, phone, role) VALUES (?, ?, ?, ?, ?)',
      ['admin@wifi.com', adminPassword, 'Admin User', '555-0000', 'admin']
    );

    // Create test user
    const userPassword = await bcrypt.hash('user123', 10);
    await database.run(
      'INSERT OR IGNORE INTO users (email, password, name, phone, address) VALUES (?, ?, ?, ?, ?)',
      ['user@wifi.com', userPassword, 'Test User', '555-1234', '123 Main St']
    );

    // Create sample plans
    const plans = [
      {
        name: 'Starter',
        description: 'Basic WiFi for casual browsing',
        bandwidth_limit: 50,
        speed_limit: 10,
        price: 9.99,
        billing_cycle: 'monthly',
        features: ['10 Mbps', '50 GB/month', 'Email support']
      },
      {
        name: 'Professional',
        description: 'High-speed WiFi for work and streaming',
        bandwidth_limit: 300,
        speed_limit: 50,
        price: 24.99,
        billing_cycle: 'monthly',
        features: ['50 Mbps', '300 GB/month', 'Priority support', 'Multiple devices']
      },
      {
        name: 'Enterprise',
        description: 'Unlimited high-speed WiFi for power users',
        bandwidth_limit: 1000,
        speed_limit: 100,
        price: 49.99,
        billing_cycle: 'monthly',
        features: ['100 Mbps', 'Unlimited data', '24/7 support', 'Static IP', 'SLA']
      }
    ];

    for (const plan of plans) {
      await database.run(
        'INSERT OR IGNORE INTO plans (name, description, bandwidth_limit, speed_limit, price, billing_cycle, features) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [plan.name, plan.description, plan.bandwidth_limit, plan.speed_limit, plan.price, plan.billing_cycle, JSON.stringify(plan.features)]
      );
    }

    console.log('Database seeded successfully!');
    console.log('\nTest Credentials:');
    console.log('Admin: admin@wifi.com / admin123');
    console.log('User: user@wifi.com / user123');
  } catch (error) {
    console.error('Error seeding database:', error);
  }
  process.exit(0);
};

seedDatabase();
