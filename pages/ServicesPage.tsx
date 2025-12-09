
import React from 'react';
import { SERVICES } from '../constants';
import { Service } from '../types';

interface ServiceCardProps {
    service: Service;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => (
    <div className="flex flex-col items-center justify-center text-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
        <div className="mb-4">{service.icon}</div>
        <h3 className="font-semibold text-luweya-gray-800">{service.name}</h3>
    </div>
);


const ServicesPage: React.FC = () => {
    const payments = SERVICES.filter(s => s.category === 'Pagamentos');
    const recharges = SERVICES.filter(s => s.category === 'Recargas');
    const betting = SERVICES.filter(s => s.category === 'Apostas');

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-luweya-black mb-2">Nossos Serviços</h1>
                <p className="text-lg text-luweya-gray-600">Facilitamos os seus pagamentos e recargas do dia a dia.</p>
            </div>
            
            <div className="space-y-12">
                <ServiceCategory title="Pagamentos" services={payments} />
                <ServiceCategory title="Recargas" services={recharges} />
                <ServiceCategory title="Apostas" services={betting} />
            </div>
        </div>
    );
};

interface ServiceCategoryProps {
    title: string;
    services: Service[];
}

const ServiceCategory: React.FC<ServiceCategoryProps> = ({ title, services }) => (
    <section>
        <h2 className="text-2xl font-bold text-luweya-black mb-6">{title}</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6">
            {services.map(service => (
                <ServiceCard key={service.name} service={service} />
            ))}
        </div>
    </section>
);


export default ServicesPage;
