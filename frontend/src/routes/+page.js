export const load = async ({ fetch }) => {
    try {
        const response = await fetch('http://localhost:3000/api/words');
        if (!response.ok) {
            throw new Error('Failed to fetch words');
        }
        const words = await response.json();
        return {
            words
        };
    } catch (error) {
        console.error("Error loading words:", error);
        return {
            words: []
        };
    }
};
