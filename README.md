# Borcelle Restaurant App

A modern React Native mobile application for Borcelle Restaurant, providing a seamless dining experience with menu browsing, cart management, order checkout, and customer reviews.

## Features

- **Home Screen** - Welcome interface with popular menu items and cart summary
- **Menu Screen** - Browse all available dishes with details and pricing
- **Item Detail** - View full item information with add-to-cart functionality
- **Cart Management** - View, edit, and manage items in your cart
- **Checkout** - Secure order confirmation process
- **Order Confirmation** - Post-order status updates
- **Reviews** - Browse and submit customer reviews
- **Theme System** - Consistent color scheme across the app

## Project Structure

```
borcelle-restaurant-app/
├── App.JS                      # Root app component with CartProvider wrapper
├── index.JS                    # React Native entry point
├── HOMESCREEN.JS               # Home page with welcome & popular items
├── MENUSCREEN.JS               # Full menu display
├── ITEMDETAIL.JS               # Detailed item view & add-to-cart
├── CARTSCREEN.JS               # Shopping cart management
├── CHECKOUTSCREEN.JS           # Order confirmation page
├── CONFIRMATIONSCREEN.JS       # Order success message
├── REVIEWSCREEN.JS             # Customer reviews list
├── WRITEREVIEWSCREEN.JS        # Submit new review form
├── components/
│   ├── HEADER.JS               # Reusable header component
│   ├── MENUITEMCARD.JS         # Menu item card display
│   ├── REVIEWCARD.JS           # Individual review display
│   └── PRIMARYBUTTON.JS        # Primary action button component
├── navigation/
│   └── APPNAVIGATOR.JS         # Stack navigation configuration
├── context/
│   └── CARTCONTEXT.JS          # Cart state management with React Context
├── data/
│   └── MENUDATA.JS             # Menu items database
└── theme/
    └── COLORS.JS               # Application color palette
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager
- React Native CLI
- Android Studio / Xcode (for emulator/device testing)

### Setup Steps

1. **Clone the repository:**
   ```bash
   git clone https://github.com/mnunenonhlanhla5-a11y/-Borcelle-app.git
   cd borcelle-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Install required React Native packages:**
   ```bash
   npm install @react-navigation/native @react-navigation/stack react-native-screens react-native-safe-area-context
   ```

## Running the App

### Android
```bash
npm run android
# or
npx react-native run-android
```

### iOS
```bash
npm run ios
# or
npx react-native run-ios
```

### Development Server
```bash
npm start
# or
npx react-native start
```

## Key Components

### Screens
- **HomeScreen** - Landing page with featured dishes and quick navigation
- **MenuScreen** - Complete menu with all restaurant offerings
- **ItemDetail** - Full item description, image, price, and add-to-cart button
- **CartScreen** - Display and manage selected items with total calculation
- **CheckoutScreen** - Order review and confirmation
- **ConfirmationScreen** - Success message and next steps
- **ReviewScreen** - Display all customer reviews with ratings
- **WriteReviewScreen** - Form to submit new reviews

### Reusable Components
- **Header** - Consistent top section with title and subtitle
- **MenuItemCard** - Displays individual menu items with image and price
- **ReviewCard** - Shows customer review with name and star rating
- **PrimaryButton** - Standard button component for actions

### State Management
- **CartContext** - Manages cart items globally using React Context API
  - `addItemToCart()` - Add item to shopping cart
  - `removeItemFromCart()` - Remove specific item from cart
  - `clearCart()` - Empty the entire cart

### Data & Styling
- **MENUDATA.JS** - Array of menu items with name, category, description, price, and image URL
- **COLORS.JS** - Centralized color definitions for consistent theming

## Theme Colors

```javascript
- Primary: #a73b3b (Restaurant Red)
- Secondary: #d99f5a (Warm Gold)
- Background: #f7f3ef (Cream)
- Surface: #ffffff (White)
- Text: #2a2a2a (Dark Gray)
- Text Secondary: #6f6f6f (Medium Gray)
- Border: #e1d8ce (Light Beige)
```

## Navigation Flow

```
Home Screen
├── View Menu → Menu Screen
│   └── Item Detail → Add to Cart
├── View Cart → Cart Screen
│   └── Checkout → Confirmation Screen
└── View Reviews → Review Screen
    └── Write Review Screen
```

## Technologies Used

- **React Native** - Mobile app framework
- **React Navigation** - Stack-based navigation system
- **React Context API** - State management for cart
- **React Native StyleSheet** - Native styling

## Future Enhancements

- User authentication and profiles
- Order history and tracking
- Payment integration
- Favorites/Wishlist feature
- Search and filter functionality
- Real-time notifications
- Admin dashboard for menu management
- Analytics and reporting

## License

This project is licensed under the MIT License.

## Contact

For questions or support, reach out to the development team or visit the GitHub repository:
[https://github.com/mnunenonhlanhla5-a11y/-Borcelle-app](https://github.com/mnunenonhlanhla5-a11y/-Borcelle-app)

---

**Enjoy your dining experience with Borcelle Restaurant!** 🍝
