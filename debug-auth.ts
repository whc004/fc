// Debug authentication
import postgres from 'postgres';
import bcrypt from 'bcrypt';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

async function testAuth() {
  try {
    console.log('Testing authentication for ceo001...\n');

    // Fetch user
    const users = await sql`
      SELECT * FROM users WHERE account_number = 'ceo001'
    `;

    if (users.length === 0) {
      console.log('❌ User not found');
      return;
    }

    const user = users[0];
    console.log('✅ User found:', {
      id: user.id,
      account_number: user.account_number,
      name: user.name,
      role: user.role,
      is_active: user.is_active,
      password_hash: user.password.substring(0, 20) + '...'
    });

    // Test password
    console.log('\nTesting password "123456"...');
    const passwordMatch = await bcrypt.compare('123456', user.password);

    if (passwordMatch) {
      console.log('✅ Password matches!');
    } else {
      console.log('❌ Password does NOT match');

      // Try to generate correct hash
      console.log('\nGenerating new hash for "123456"...');
      const newHash = await bcrypt.hash('123456', 10);
      console.log('New hash:', newHash);

      // Test with new hash
      const newMatch = await bcrypt.compare('123456', newHash);
      console.log('New hash test:', newMatch ? '✅ Works' : '❌ Failed');
    }

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await sql.end();
  }
}

testAuth();
