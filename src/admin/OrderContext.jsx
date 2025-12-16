// src/context/OrderContext.jsx
import { createContext, useContext } from "react";
// ⚠️ உங்கள் file path-க்கு ஏற்ப db-ஐ import செய்யவும்
import { db } from "../firebaseConfig"; 
import { collection, addDoc, Timestamp } from "firebase/firestore";

const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
    /**
     * புதிய ஆர்டரை Firebase Firestore-ல் உள்ள "orders" Collection-ல் சேர்க்கிறது.
     * @param {object} orderData - வாடிக்கையாளர் விவரங்கள் மற்றும் தயாரிப்புகள் உட்பட ஆர்டர் டேட்டா.
     */
    const addOrder = async (orderData) => {
        try {
            const docRef = await addDoc(collection(db, "orders"), {
                ...orderData,
                orderDate: Timestamp.now(), // ஆர்டர் செய்த நேரத்தை Timestamp-ஆக சேமிக்கிறது
                paymentStatus: "PENDING",
                orderStatus: "NEW_WHATSAPP", // WhatsApp மூலம் வந்த ஆர்டரைக் குறிக்க
                deliveryDate: null,
            });
            console.log("Order saved to Firestore with ID: ", docRef.id);
            return { success: true, id: docRef.id };
        } catch (error) {
            console.error("Error saving order to Firestore:", error);
            return { success: false, error: error.message };
        }
    };

    return (
        <OrderContext.Provider value={{ addOrder }}>
            {children}
        </OrderContext.Provider>
    );
};

export const useOrders = () => {
    const context = useContext(OrderContext);
    if (!context) {
        throw new Error("useOrders must be used within an OrderProvider");
    }
    return context;
};