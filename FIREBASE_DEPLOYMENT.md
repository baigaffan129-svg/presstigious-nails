# Firebase Deployment Guide - Presstigious Nails

## 🚀 Step-by-Step Deployment

### Step 1: Install Firebase CLI

```bash
npm install -g firebase-tools
```

Verify installation:
```bash
firebase --version
```

---

### Step 2: Login to Firebase

```bash
firebase login
```

This will open your browser for authentication. Login with your Firebase account.

**Note**: If you need to use a different account:
```bash
firebase logout
firebase login
```

---

### Step 3: Initialize Firebase (Already Done!)

Your project is already configured with:
- **Project ID**: `gen-lang-client-0268921638`
- **Firebase Config**: `firebase-applet-config.json`
- **Firestore Rules**: `firestore.rules`
- **Firebase Configuration**: `firebase.json`

---

### Step 4: Build the Application

Before deploying, build the frontend:

```bash
npm run build
```

This creates optimized files in the `dist/` folder.

---

### Step 5: Deploy to Firebase

#### Option A: Deploy Everything
```bash
firebase deploy
```

This deploys:
- ✅ Hosting (your React app)
- ✅ Firestore Database
- ✅ Firestore Rules
- ✅ Storage

#### Option B: Deploy Only Hosting
```bash
firebase deploy --only hosting
```

#### Option C: Deploy Specific Services
```bash
# Deploy only Firestore
firebase deploy --only firestore

# Deploy only hosting
firebase deploy --only hosting:presstigious-nails

# Deploy only storage
firebase deploy --only storage
```

---

### Step 6: View Your Live Website

After deployment completes, you'll see the hosting URL:

```
✔ Deploy complete!

Project Console: https://console.firebase.google.com/project/gen-lang-client-0268921638/overview
Hosting URL: https://gen-lang-client-0268921638.web.app
```

Open the Hosting URL in your browser to see your live website!

---

## 📋 Complete Deployment Checklist

- [ ] Run `npm run build`
- [ ] Run `firebase login`
- [ ] Run `firebase deploy`
- [ ] Check console for any errors
- [ ] Visit your hosting URL
- [ ] Test all features

---

## 🔧 If You Need to Create a New Firebase Project

### Create New Project in Firebase Console

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Create a project" or "Add project"
3. Enter project name: `Presstigious Nails`
4. Accept terms and create project
5. Create a Web App for your project
6. Copy the config values

### Update firebase-applet-config.json

Replace the file contents with your new project config:

```json
{
  "projectId": "YOUR_NEW_PROJECT_ID",
  "appId": "YOUR_APP_ID",
  "apiKey": "YOUR_API_KEY",
  "authDomain": "YOUR_PROJECT.firebaseapp.com",
  "firestoreDatabaseId": "YOUR_DATABASE_ID",
  "storageBucket": "YOUR_PROJECT.firebasestorage.app",
  "messagingSenderId": "YOUR_SENDER_ID",
  "measurementId": "YOUR_MEASUREMENT_ID"
}
```

### Update firebase.json

Change the project ID:

```json
{
  "projects": {
    "default": "YOUR_NEW_PROJECT_ID"
  },
  ...
}
```

---

## 🔐 Set Environment Variables for Production

Update `.env.production`:

```env
NODE_ENV=production
VITE_API_BASE=https://gen-lang-client-0268921638.web.app/api
VITE_FIREBASE_PROJECT=gen-lang-client-0268921638
```

---

## 🌐 Custom Domain Setup (Optional)

1. Go to Firebase Console
2. Select your project
3. Go to Hosting → Custom Domain
4. Click "Add custom domain"
5. Follow the instructions to add your domain

---

## 📊 Monitor Your Deployment

### View Hosting Analytics
- Firebase Console → Hosting → Insights
- Check traffic, errors, and performance

### View Logs
```bash
firebase functions:log
```

### View Deployment History
```bash
firebase hosting:channels:list
```

---

## 🐛 Troubleshooting

### Build Fails
```bash
npm run clean
npm install
npm run build
```

### Permission Denied
```bash
firebase projects:list  # Check project ID
firebase use gen-lang-client-0268921638  # Set active project
```

### Deployment Fails
```bash
firebase deploy --debug  # See detailed errors
```

### Storage Quota Exceeded
Upgrade to Firebase Blaze plan in console

---

## 🚨 Common Issues & Solutions

### Issue: "Invalid credential"
**Solution**: 
```bash
firebase logout
firebase login
firebase deploy
```

### Issue: "Permission denied"
**Solution**: Check Firebase Console → IAM & Admin → Grant permissions

### Issue: "Function failed on load"
**Solution**: Check Node.js version matches firebase.json runtime

### Issue: Hosting shows old version
**Solution**: 
```bash
firebase hosting:delete-channel preview  # Clear old deploys
firebase deploy --force
```

---

## 📱 Deploy to Multiple Environments

### Staging Environment
```bash
firebase deploy --only hosting:presstigious-nails --project staging-project
```

### Production Environment
```bash
firebase deploy --only hosting:presstigious-nails --project prod-project
```

---

## 🔄 CI/CD Deployment (GitHub Actions)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Firebase

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - run: npm install
      - run: npm run build
      
      - uses: FirebaseExtended/action-hosting-deploy@v0
        with:
          repoToken: '${{ secrets.GITHUB_TOKEN }}'
          firebaseServiceAccount: '${{ secrets.FIREBASE_SERVICE_ACCOUNT }}'
          projectId: gen-lang-client-0268921638
```

---

## 📈 Monitoring & Maintenance

### Weekly Tasks
- [ ] Check hosting analytics
- [ ] Review error logs
- [ ] Monitor database usage
- [ ] Check storage quota

### Monthly Tasks
- [ ] Review security rules
- [ ] Update dependencies
- [ ] Backup important data
- [ ] Review cost

---

## 💡 Pro Tips

1. **Always build before deploying**
   ```bash
   npm run build && firebase deploy
   ```

2. **Test locally first**
   ```bash
   firebase emulators:start
   ```

3. **Use preview URLs**
   ```bash
   firebase hosting:channel:deploy preview-01
   ```

4. **Monitor performance**
   - Set up Google Analytics
   - Enable Performance Monitoring
   - Set up error tracking

---

## 🆘 Need Help?

- **Firebase Docs**: https://firebase.google.com/docs
- **Firebase CLI Reference**: https://firebase.google.com/docs/cli
- **Community Support**: https://stackoverflow.com/questions/tagged/firebase

---

## ✅ Deployment Successful! 

Your Presstigious Nails website is now live on Firebase!

**Live URL**: https://gen-lang-client-0268921638.web.app
**Project ID**: gen-lang-client-0268921638
**Firebase Console**: https://console.firebase.google.com/project/gen-lang-client-0268921638

🎉 Congratulations! Your e-commerce site is deployed!
