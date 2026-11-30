import React, { useState } from 'react';
import Hero from '../components/Home/Hero.jsx';
import Categories from '../components/Home/Categories.jsx';
import FeaturedRestaurants from '../components/Home/FeaturedRestaurants.jsx';
import Footer from '../components/Home/Footer.jsx';

export default function Home({ onRestaurantSelect, currentLocation }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategories, setSelectedCategories] = useState([]);

    const handleSearchSubmit = (query) => {
        setSearchQuery(query);
        const section = document.getElementById('restaurants-section');
        if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const handleResetFilters = () => {
        setSearchQuery('');
        setSelectedCategories([]);
    };

    return (
        <main id="top" className="min-h-screen bg-canvas text-ink" dir="rtl">
            <Hero
                currentLocation={currentLocation}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                onSearchSubmit={handleSearchSubmit}
            />

            <Categories
                selectedCategories={selectedCategories}
                onSelectCategories={setSelectedCategories}
            />

            <FeaturedRestaurants
                onRestaurantSelect={onRestaurantSelect}
                searchQuery={searchQuery}
                selectedCategories={selectedCategories}
                onResetFilters={handleResetFilters}
            />

            <Footer />
        </main>
    );
}