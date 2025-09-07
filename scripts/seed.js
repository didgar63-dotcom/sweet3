(async function(){
  if(!process.env.DATABASE_URL){
    console.log('No DATABASE_URL — skipping seed.');
    process.exit(0);
  }
  const { PrismaClient } = require('@prisma/client');
  const prisma = new PrismaClient();
  try {
    console.log('Seeding sample products...');
    await prisma.product.createMany({
      data: [
        { name: 'کیک شکلاتی کلاسیک', slug: 'classic-chocolate-cake', price: 550000, description: 'شکلاتی خالص با بافت مرطوب' },
        { name: 'کیک پسته‌ای لاکچری', slug: 'pistachio-drip-cake', price: 1250000, description: 'کیک با کرم پسته و تزئین طلا' },
        { name: 'کیک لیمو و وانیل', slug: 'lemon-vanilla-cake', price: 620000, description: 'ترش و شیرین، مناسب مهمانی' }
      ],
      skipDuplicates: true
    });
    console.log('Seed complete.');
  } catch(e){
    console.error(e);
  } finally {
    await prisma.$disconnect();
  }
})();
