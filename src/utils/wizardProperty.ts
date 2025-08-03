const STORAGE_KEY = "wizard_property";

type WizardData = {
    propertyId?: string;
    propertyPriceId?: string;
    propertyImageId?: string;
    propertyFacilityId?: string;
    step?: number;
}

export const wizardPropertyManager = {
    save: (data: Partial<WizardData>) => {
        const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}")
        const updated = { ...existing, ...data };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    },
    load: (): WizardData | null => {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        try {
            return JSON.parse(raw);
        } catch (error) {
            return null;
        }
    },
    clear: () => {
        localStorage.removeItem(STORAGE_KEY);
    }
}
