


const BASE_URL = 'http://localhost:5000';

async function testRegister() {
    const testUser = {
        name: "Test User",
        email: `test${Date.now()}@example.com`,
        password: "password123",
        role: "regulator"
    };

    try {
        console.log("Attempting to register user:", testUser.email);
        const response = await fetch(`${BASE_URL}/users`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                ...testUser,
                id: Date.now().toString()
            })
        });

        if (response.ok) {
            const data = await response.json();
            console.log("Registration successful:", data);
        } else {
            console.error("Registration failed:", response.status, response.statusText);
            const text = await response.text();
            console.error("Response:", text);
        }
    } catch (error) {
        console.error("Error during registration:", error);
    }
}

testRegister();
