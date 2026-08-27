const PIN_CODE_KEY = 'auth_pin_code';

export const savePin = async (pin: string) => {
    await SecureStore.setItemAsync(PIN_CODE_KEY, pin);
};

export const getPin = async () => {
    return await SecureStore.getItemAsync(PIN_CODE_KEY);
};

export const clearPin = async () => {
    await SecureStore.deleteItemAsync(PIN_CODE_KEY);
};
