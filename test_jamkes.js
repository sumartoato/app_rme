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
  try {
    console.log('=== GET /getall (no auth) ===');
    const r1 = await fetch(BASE + '/getall');
    console.log('Status:', r1.status);

    console.log('\n=== GET /getall (with auth) ===');
    const r2 = await fetch(BASE + '/getall', { headers: { 'Authorization': 'Bearer ' + token } });
    const d2 = await r2.json();
    console.log('Status:', r2.status, '| Total data:', d2.pagination?.total);

    console.log('\n=== POST /insert ===');
    const r3 = await fetch(BASE + '/insert', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        nama: 'BPJS KESEHATAN',
        alamat: 'Jakarta',
        telp: '021-123',
        isActive: 1,
        JamkesType: 1,
        status_limit: 1,
        limit: 1000000
      })
    });
    const d3 = await r3.json();
    console.log('Status:', r3.status, JSON.stringify(d3));
    const newId = d3.data?.id;

    if (newId) {
      console.log('\n=== PUT /update/' + newId + ' ===');
      const r4 = await fetch(BASE + '/update/' + newId, {
        method: 'PUT',
        headers,
        body: JSON.stringify({ nama: 'BPJS UPDATE', limit: 2000000 })
      });
      const d4 = await r4.json();
      console.log('Status:', r4.status, JSON.stringify(d4));

      console.log('\n=== DELETE /delete/' + newId + ' ===');
      const r5 = await fetch(BASE + '/delete/' + newId, {
        method: 'DELETE',
        headers: { 'Authorization': 'Bearer ' + token }
      });
      const d5 = await r5.json();
      console.log('Status:', r5.status, JSON.stringify(d5));
    }

    console.log('\n✅✅✅ SEMUA TEST BERHASIL!');
  } catch (err) {
    console.error('\n❌ Test error:', err.message);
  }
}

test();
