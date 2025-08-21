import React from 'react';
import { Grid } from '@chakra-ui/react';
import CountryCard from './CountryCard';

const CountryList = ({ countries, onSelect, selectedCountry }) => {
    return (
        <Grid templateColumns="repeat(auto-fill, minmax(200px, 1fr))" gap={6} my={8}>
            {countries.map(country => (
                <CountryCard
                    key={country.code}
                    country={country}
                    onSelect={onSelect}
                    isSelected={selectedCountry && selectedCountry.name === country.name}
                />
            ))}
        </Grid>
    );
};

export default CountryList;