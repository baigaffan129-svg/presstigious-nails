# Firebase Project Setup: Presstigious Nails

## 🎯 PROJECT RENAMING & GOOGLE APIs SETUP

### Step 1: Rename Firebase Project Display Name

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project: **gen-lang-client-0268921638**
3. Click **⚙️ Project Settings** (top right)
4. In **General** tab, find **Project name**
5. Change it to: **Presstigious Nails**
6. Click **Save**

✅ **Project ID remains**: `gen-lang-client-0268921638` (cannot change)
✅ **Display Name**: "Presstigious Nails"

---

## 🔑 Enable Google APIs

### Option A: Google Sign-In (Already Configured)
- ✅ Already enabled in your project
- Users can login with Google

### Option B: Enable Additional Google APIs

#### 1. Google Maps API (Optional - for store locator)
```
1. Go to: https://console.cloud.google.com/
2. Select project: gen-lang-client-0268921638
3. Search for: "Maps JavaScript API"
4. Click "Enable"
```

#### 2. Google Places API (Optional - for address autocomplete)
```
1. Go to: https://console.cloud.google.com/
2. Select project: gen-lang-client-0268921638
3. Search for: "Places API"
4. Click "Enable"
5. Create API Key (Credentials)
```

#### 3. Google Analytics API (Optional - for tracking)
```
Already included in Firebase Analytics
```

#### 4. Google Gemini AI (Already Configured)
- API Key already configured for chatbot
- In your `.env` file

---

## 📝 Update Firebase Config

Your `firebase-applet-config.json` is already correct:

```json
{
  "projectId": "gen-lang-client-0268921638",
  "appId": "1:1062739932764:web:d95be7004245e7c949d899",
  "apiKey": "AIzaSyASqBl9swRDrJd47ZjVGGVXfXCTi_BQuP4",
  "authDomain": "gen-lang-client-0268921638.firebaseapp.com",
  "firestoreDatabaseId": "ai-studio-128b4ab5-2e7b-4d64-8173-07e48fa96fab",
  "storageBucket": "gen-lang-client-0268921638.firebasestorage.app",
  "messagingSenderId": "1062739932764"
}
```

---

## 🔐 Google Sign-In Configuration

Your Google Sign-In is already set up in `src/lib/firebase.ts`:

```typescript
export const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error) {
    console.error('Google Sign In Error:', error);
    throw error;
  }
};
```

---

## ✅ QUICK SUMMARY

| Item | Status | Details |
|------|--------|---------|
| Project ID | ✅ Active | gen-lang-client-0268921638 |
| Display Name | 🔄 Update in Console | Change to "Presstigious Nails" |
| Google Sign-In | ✅ Enabled | Users can login with Google |
| Gemini AI | ✅ Configured | Chatbot ready |
| Firebase Hosting | ✅ Live | https://gen-lang-client-0268921638.web.app |
| Firestore | ⏳ Requires Billing | Enable if needed |
| Storage | ⏳ Requires Billing | Enable if needed |

---

## 🚀 Manual Steps to Rename Project

1. **Open Firebase Console**
   - URL: https://console.firebase.google.com/project/gen-lang-client-0268921638/settings/general

2. **Find Project Settings**
   - Click ⚙️ icon (top right)
   - Select "Project Settings"

3. **Change Display Name**
   - Current: (empty or gen-lang-client-0268921638)
   - New: **Presstigious Nails**

4. **Save Changes**
   - Click "Save"

5. **Verify in Console**
   - Project name now shows as "Presstigious Nails"

---

## 💡 Google APIs Already Integrated

Your project already has:
- ✅ Google Authentication (Sign-in)
- ✅ Google Gemini AI (Chatbot)
- ✅ Google Fonts (Styling)
- ✅ Google Analytics (ready)

---

## 📞 Need More Google APIs?

To enable any other Google API:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select your project: **gen-lang-client-0268921638**
3. Search for the API you need
4. Click "Enable"
5. Configure credentials if needed

**Commonly used APIs:**
- Google Maps API
- Google Places API
- Google Translate API
- Google Text-to-Speech API

---

## ✨ Your Project is Ready!

Everything is configured. Just rename the display name in Firebase Console and you're all set!

**Project Details:**
- 📍 Display Name: **Presstigious Nails** (to be set)
- 🔑 Project ID: `gen-lang-client-0268921638`
- 🌐 Live Site: https://gen-lang-client-0268921638.web.app
- ✅ Google APIs: Enabled and configured
