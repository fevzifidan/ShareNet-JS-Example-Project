# ShareNet CRUD Uygulaması

ReactJS + React-Bootstrap ile geliştirilmiş üniversite öğrencilerinin not ve ilan paylaşımında bulunduğu bir web projesi konsepti geliştirilmiştir.

## 🚀 Özellikler

- ✅ Tamamen mock'lanmış backend davranışı
- ✅ LocalStorage ile veri persist etme
- ✅ Yeni kullanıcı kaydı
- ✅ Login işlemi
- ✅ Not ve İlan paylaşımı
- ✅ Paylaşılan not ve ilanların güncellenmesi ve silinmesi
- ✅ Netlify'a deploy edilmiştir.

#### 🌐 Netlify Adresi: https://sharenet-js-web-project.netlify.app/login

## 📦 Kurulum

```bash
# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev
```

## 📁 Proje Yapısı

```
src/
|   App.css
|   App.jsx      
|   index.css    
|   main.jsx     
|   
+---assets       
|       hero.png 
|       react.svg
|       vite.svg 
|       
+---components
|   +---Common
|   |       CategoryBadge.jsx  
|   |       DriveLinkButton.jsx
|   |       LoadingSpinner.jsx
|   |       NoData.jsx        
|   |       SearchBar.jsx     
|   |       ShareCard.jsx
|   |       StatCard.jsx
|   |
|   +---Layout
|   |       AppLayout.jsx
|   |       AppNavbar.jsx
|   |
|   \---Route
|           GuestRoute.jsx
|           ProtectedRoute.jsx
|
+---context
|       AuthContext.jsx
|
+---pages
|   +---Ads
|   |       AdForm.jsx
|   |       MyAds.jsx
|   |       
|   +---Auth
|   |       Login.jsx
|   |       Register.jsx
|   |
|   +---Home
|   |       Home.jsx
|   |
|   +---Notes
|   |       MyNotes.jsx
|   |       NoteForm.jsx
|   |
|   \---NotFound
|           NotFound.jsx
|
+---services
|       api.js
|       notification.js
|
\---styles
        global.css
```

## 🔧 Teknolojiler

- **JavaScript**
- **React-Bootstrap** - Modern Component Library
- **Vite** - Build tool
- **Netlify** - Hosting

## 👨‍💻 Geliştirici

Fevzi FİDAN
