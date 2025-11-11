import { Config } from '@/types';
import salonConfig from '@/config/salon.json';
import classConfig from '@/config/class.json';
import rentalConfig from '@/config/rental.json';

const configs: Record<string, Config> = {
    salon: salonConfig as Config,
    class: classConfig as Config,
    rental: rentalConfig as Config,
};

export const getConfig = (vertical: string): Config => {
    const config = configs[vertical];
    if (!config) {
        throw new Error(`Config not found for vertical: ${vertical}`);
    }
    return config;
}

export const getAllConfigs = (): Record<string, Config> => {
    return configs;
}

export const getAvailableVerticals = (): string[] => {
    return Object.keys(configs);
}