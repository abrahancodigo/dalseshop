"use client";

import { AuthProvider } from "@/context/AuthContext";
import { StoreProvider } from "@/context/StoreContext";
import { CartProvider } from "@/context/CartContext";
import { ImageProvider } from "@/context/ImageContext";
import CartDrawer from "@/components/store/CartDrawer";
import HolidayGreeting from "@/components/store/HolidayGreeting";
import MobileTabBar from "@/components/store/MobileTabBar";
import SnowOverlay from "@/components/store/SnowOverlay";
import ModalImage from "./ModalImage";
import CookieConsent from "@/components/store/CookieConsent";

export default function Providers({ children }) {
  return (
    <ImageProvider>
      <AuthProvider>
        <StoreProvider>
          <CartProvider>
            {children}
            <SnowOverlay />
            <MobileTabBar />
            <CartDrawer />
            <ModalImage />
            <CookieConsent />
            <HolidayGreeting />
          </CartProvider>
        </StoreProvider>
      </AuthProvider>
    </ImageProvider>
  );
}
