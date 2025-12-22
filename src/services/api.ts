const BASE_URL = 'http://localhost:5000';

import type { LoginCredentials, RegisterData, AuthResponse, User } from '../types/auth.types';

export interface Ambulance {
    id: number;
    name: string;
    status: 'AVAILABLE' | 'BUSY' | 'MAINTENANCE';
    lat: number;
    lng: number;
    type: 'ALS' | 'BLS';
    crew: string[];
}

export interface Incident {
    id: number;
    address: string;
    patientName: string;
    severity: 'CRITICAL' | 'MODERATE' | 'LOW';
    status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
    lat: number;
    lng: number;
    assignedAmbulanceId: number | null;
    createdAt: string;
    resolvedAt?: string;
}

export interface ActivityLog {
    id: number;
    type: string;
    message: string;
    timestamp: string;
}

export const api = {
    
    getIncidents: async (): Promise<Incident[]> => {
        const res = await fetch(`${BASE_URL}/incidents`);
        return res.json();
    },
    getActivityLogs: async (): Promise<ActivityLog[]> => {
        const res = await fetch(`${BASE_URL}/activityLogs`);
        return res.json();
    },
    createIncident: async (incident: Omit<Incident, 'id' | 'createdAt'>) => {
        const res = await fetch(`${BASE_URL}/incidents`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...incident, createdAt: new Date().toISOString() }),
        });
        return res.json();
    },
    updateAmbulanceStatus: async (id: number, status: string) => {
        const res = await fetch(`${BASE_URL}/ambulances/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status }),
        });
        return res.json();
    },
    updateIncidentStatus: async (id: number, status: string, assignedAmbulanceId?: number | null) => {
        const body: any = { status };
        if (assignedAmbulanceId !== undefined) {
            body.assignedAmbulanceId = assignedAmbulanceId;
        }
        const res = await fetch(`${BASE_URL}/incidents/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
        });
        return res.json();
    },
    updateIncident: async (id: number, data: Partial<Incident>) => {
        const res = await fetch(`${BASE_URL}/incidents/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        if (!res.ok) {
            throw new Error('Failed to update incident');
        }
        return res.json();
    },
    deleteIncident: async (id: number) => {
        const res = await fetch(`${BASE_URL}/incidents/${id}`, {
            method: 'DELETE',
        });
        if (!res.ok) {
            throw new Error('Failed to delete incident');
        }
        return res.json();
    },

    getAmbulances: async (): Promise<Ambulance[]> => {
        const res = await fetch(`${BASE_URL}/ambulances`);
        if (!res.ok) {
            throw new Error('Failed to fetch ambulances');
        }
        return res.json();
    },

    createAmbulance: async (ambulance: Omit<Ambulance, 'id'>): Promise<Ambulance> => {
        const res = await fetch(`${BASE_URL}/ambulances`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(ambulance),
        });
        if (!res.ok) {
            throw new Error('Failed to create ambulance');
        }
        return res.json();
    },

    updateAmbulance: async (id: number, data: Partial<Ambulance>): Promise<Ambulance> => {
        const res = await fetch(`${BASE_URL}/ambulances/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        if (!res.ok) {
            throw new Error('Failed to update ambulance');
        }
        return res.json();
    },

    deleteAmbulance: async (id: number): Promise<void> => {
        const res = await fetch(`${BASE_URL}/ambulances/${id}`, {
            method: 'DELETE',
        });
        if (!res.ok) {
            throw new Error('Failed to delete ambulance');
        }
    },
};

// Authentication API
export const authApi = {
    login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
        // Fetch all users and find matching credentials
        const res = await fetch(`${BASE_URL}/users?email=${credentials.email}`);
        const users: User[] = await res.json();

        if (users.length === 0) {
            throw new Error('Invalid email or password');
        }

        const user = users[0];
        // In a real app, password would be hashed. For JSON server, we do simple comparison
        const passwordRes = await fetch(`${BASE_URL}/users/${user.id}`);
        const fullUser: any = await passwordRes.json();

        if (fullUser.password !== credentials.password) {
            throw new Error('Invalid email or password');
        }

        // Generate a simple token (in production, this would be a JWT from backend)
        const token = `token_${user.id}_${Date.now()}`;

        return {
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
            token,
        };
    },

    register: async (userData: RegisterData): Promise<AuthResponse> => {
        // Check if user already exists
        // console.log(userData);
        const checkRes = await fetch(`${BASE_URL}/users?email=${userData.email}`);
        // console.log('this is the test :' + checkRes);
        const existingUsers = await checkRes.json();

        if (existingUsers.length > 0) {
            throw new Error('User with this email already exists');
        }

        // Create new user
        const newUser = {
            id: Date.now().toString(),
            name: userData.name,
            email: userData.email,
            password: userData.password, // In production, this would be hashed
            role: userData.role,
        };

        const res = await fetch(`${BASE_URL}/users`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newUser),
        });

        const createdUser = await res.json();

        // Generate token
        const token = `token_${createdUser.id}_${Date.now()}`;

        return {
            user: {
                id: createdUser.id,
                name: createdUser.name,
                email: createdUser.email,
                role: createdUser.role,
            },
            token,
        };
    },
};

// export const fleetApi = {
//     getAmbulances: async (): Promise<Ambulance[]> => {
//         const res = await fetch(`${BASE_URL}/ambulances`);
//         if (!res.ok) {
//             throw new Error('Failed to fetch ambulances');
//         }
//         return res.json();
//     },

//     createAmbulance: async (ambulance: Omit<Ambulance, 'id'>): Promise<Ambulance> => {
//         const res = await fetch(`${BASE_URL}/ambulances`, {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify(ambulance),
//         });
//         if (!res.ok) {
//             throw new Error('Failed to create ambulance');
//         }
//         return res.json();
//     },

//     updateAmbulance: async (id: number, data: Partial<Ambulance>): Promise<Ambulance> => {
//         const res = await fetch(`${BASE_URL}/ambulances/${id}`, {
//             method: 'PATCH',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify(data),
//         });
//         if (!res.ok) {
//             throw new Error('Failed to update ambulance');
//         }
//         return res.json();
//     },

//     deleteAmbulance: async (id: number): Promise<void> => {
//         const res = await fetch(`${BASE_URL}/ambulances/${id}`, {
//             method: 'DELETE',
//         });
//         if (!res.ok) {
//             throw new Error('Failed to delete ambulance');
//         }
//     },
// };
