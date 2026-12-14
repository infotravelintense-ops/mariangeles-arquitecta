import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { projects } from '../data/projects';
import { articles } from '../data/journal';

const prisma = new PrismaClient();

function textToHtml(text?: string): string {
  if (!text) return '';
  const blocks = text.split(/\n\n+/).map((b) => b.trim()).filter(Boolean);
  return blocks
    .map((b) => {
      if (b.startsWith('## ')) return `<h2>${b.replace(/^##\s+/, '')}</h2>`;
      if (b.startsWith('# ')) return `<h2>${b.replace(/^#\s+/, '')}</h2>`;
      return `<p>${b.replace(/\n/g, '<br>')}</p>`;
    })
    .join('\n');
}

async function seedUsers() {
  // Hidden mandatory test account (never surfaced to the user)
  const testEmail = 'abacus-94d9ae13@example.com';
  const testPass = 'hh1WJz9fl@';
  await prisma.user.upsert({
    where: { email: testEmail },
    update: {},
    create: { email: testEmail, name: 'Test Admin', password: await bcrypt.hash(testPass, 10), role: 'admin' },
  });

  // Client admin account (surfaced to the user)
  const clientEmail = 'admin@perezcabreraarquitectos.com';
  const clientPass = 'PerezCabrera2026!';
  await prisma.user.upsert({
    where: { email: clientEmail },
    update: { password: await bcrypt.hash(clientPass, 10), role: 'admin' },
    create: { email: clientEmail, name: 'Pérez Cabrera Arquitectos', password: await bcrypt.hash(clientPass, 10), role: 'admin' },
  });
  console.log('Users seeded.');
}

async function seedProjects() {
  for (let i = 0; i < projects.length; i++) {
    const p = projects[i];
    const existing = await prisma.project.findUnique({ where: { slug: p.slug } });
    if (existing) {
      console.log(`Project ${p.slug} exists, skipping.`);
      continue;
    }
    const created = await prisma.project.create({
      data: {
        slug: p.slug,
        number: p.number ?? String(i + 1).padStart(2, '0'),
        titleEs: p.title?.es ?? '',
        titleEn: p.title?.en ?? '',
        subtitleEs: p.subtitle?.es ?? '',
        subtitleEn: p.subtitle?.en ?? '',
        locationEs: p.location?.es ?? '',
        locationEn: p.location?.en ?? '',
        year: p.year ?? '',
        statusEs: p.status?.es ?? '',
        statusEn: p.status?.en ?? '',
        categoryEs: p.category?.es ?? '',
        categoryEn: p.category?.en ?? '',
        categorySlug: p.categorySlug ?? 'obra-nueva',
        descriptionEs: textToHtml(p.description?.es),
        descriptionEn: textToHtml(p.description?.en),
        featured: !!p.featured,
        published: true,
        order: i,
      },
    });
    const imgs = p.images ?? [];
    const coverIdx = imgs.findIndex((im) => im.src === p.coverImage);
    const mainIdx = coverIdx >= 0 ? coverIdx : 0;
    for (let j = 0; j < imgs.length; j++) {
      const im = imgs[j];
      await prisma.projectImage.create({
        data: {
          projectId: created.id,
          cloud_storage_path: '',
          url: im.src,
          altEs: im.alt ?? '',
          altEn: im.alt ?? '',
          isMain: j === mainIdx,
          isPublic: true,
          order: j,
        },
      });
    }
    console.log(`Project ${p.slug} created with ${imgs.length} images.`);
  }
  console.log('Projects seeded.');
}

async function seedArticles() {
  for (let i = 0; i < articles.length; i++) {
    const a = articles[i];
    const existing = await prisma.article.findUnique({ where: { slug: a.slug } });
    if (existing) {
      console.log(`Article ${a.slug} exists, skipping.`);
      continue;
    }
    await prisma.article.create({
      data: {
        slug: a.slug,
        titleEs: a.title?.es ?? '',
        titleEn: a.title?.en ?? '',
        excerptEs: a.excerpt?.es ?? '',
        excerptEn: a.excerpt?.en ?? '',
        categoryEs: a.category?.es ?? '',
        categoryEn: a.category?.en ?? '',
        date: a.date ?? '',
        coverImagePath: '',
        coverImageUrl: a.coverImage ?? '',
        contentEs: textToHtml(a.content?.es),
        contentEn: textToHtml(a.content?.en),
        published: true,
        order: i,
      },
    });
    console.log(`Article ${a.slug} created.`);
  }
  console.log('Articles seeded.');
}

async function seedSettings() {
  const defaults = [
    { key: 'contact_email', label: 'Email de contacto', group: 'contacto', value: 'ma@perezcabreraarquitectos.com' },
    { key: 'contact_phone1', label: 'Teléfono principal', group: 'contacto', value: '+34 661 126 073' },
    { key: 'contact_phone2', label: 'Teléfono secundario', group: 'contacto', value: '+34 971 967 928' },
    { key: 'contact_whatsapp', label: 'WhatsApp (solo números, con prefijo)', group: 'contacto', value: '34661126073' },
    { key: 'contact_address', label: 'Dirección', group: 'contacto', value: 'C/ Joan Crespí, 3, bajo 1, 07014 Palma de Mallorca' },
    { key: 'contact_instagram', label: 'Instagram (URL)', group: 'redes', value: 'https://www.instagram.com/perezcabreraarq/' },
    { key: 'contact_map_embed', label: 'Google Maps (URL para insertar / embed)', group: 'contacto', value: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgylCvkLiVMDTRby2luy5Mm8uBVMjBB3LwE0wwodJO96f-Kt_58Oc47fHHDr1O1Y_WRl0XnZHoOocsfRuQdb0kemScoZLy-ietCtKTNURjxcGuzSBdQy5fa7ffc_nYYHAarpCoRizZWl0rEtEcI9ILtLCBfc0GS7QV1kMcBUR8updPw8PmNUdULK5AYYwY/s1080/Mapa%20instalaciones%20Nando%20Yosu%20La%20Alberica%20-%20S20.jpg' },
  ];
  for (const s of defaults) {
    await prisma.siteSetting.upsert({
      where: { key: s.key },
      update: { label: s.label, group: s.group },
      create: s,
    });
  }
  console.log('Settings seeded.');
}

async function main() {
  await seedUsers();
  await seedProjects();
  await seedArticles();
  await seedSettings();
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
