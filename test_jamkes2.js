import jwt from 'jsonwebtoken';

const token = jwt.sign(
  { userId: 1, username: 'admin', companyId: 1, permissions: [] },
  'developmentsecret',
  { expiresIn: '1d' }
);

const BASE = 'http://localhost:8012/api/rme/refjamkes';
const headers = {
  'Content-Type': 'application/json',
  'Authorization': 'Bearer ' + token
};

async function test() {
  // Test existing endpoint first
  console.log('=== Test refobat (existing) ===');
  try {
    const r0 = await fetch('http://localhost:8012/api/rme/refobat/getall', {
      headers: { 'Authorization': 'Bearer ' + token }
    });
    console.log('refobat status:', r0.status);
    const t0 = await r0.text();
    console.log('refobat response (first 100 chars):', t0.substring(0, 100));
  } catch (e) {
    console.log('refobat error:', e.message);
  }

  // Test refjamkes
  console.log('\n=== Test refjamkes ===');
  try {
    const r1 = await fetch(BASE + '/getall', {
      headers: { 'Authorization': 'Bearer ' + token }
    });
    console.log('refjamkes status:', r1.status);
    const t1 = await r1.text();
    console.log('refjamkes response (first 200 chars):', t1.substring(0, 200));
  } catch (e) {
    console.log('refjamkes error:', e.message);
  }
}

test();
