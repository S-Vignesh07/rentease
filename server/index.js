// ... (API routes)

// 1. Serve the Customer React App (Main domain)
app.use(express.static(path.join(__dirname, '../client/dist')));

// 2. Serve the Admin React App (At /admin route)
app.use('/admin', express.static(path.join(__dirname, '../admin/dist')));

// 3. Catch-all for Customer App
app.use((req, res, next) => {
  if (req.originalUrl.startsWith('/api') || req.originalUrl.startsWith('/admin')) return next();
  res.sendFile(path.join(__dirname, '../client/dist/index.html'));
});

// 4. Catch-all for Admin App
app.use('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, '../admin/dist/index.html'));
});