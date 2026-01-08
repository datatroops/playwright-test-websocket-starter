import { Message } from './wsValidator';

export interface MalformedMessage {
    id: string;
    timestamp: string;
    type: string;
    data: string;
    [key: string]: any;
}

export function generateMessage(id: number): Message {
    return {
        id: id,
        timestamp: new Date().toISOString(),
        type: 'heartbeat',
        data: `Message number ${id}`
    };
}

export function generateMalformedMessage(id: number): MalformedMessage {
    return {
        id: 'one',
        timestamp: new Date().toISOString(),
        type: 'heartbeat',
        data: `Message number ${id}`
    };
}
