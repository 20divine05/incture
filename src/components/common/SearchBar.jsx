import React from 'react';
import { Box, TextField } from '@mui/material';
import { FiSearch } from 'react-icons/fi';

function SearchBar({ value, onChange, placeholder = 'Search', ariaLabel }) {
  return (
    <TextField
      value={value}
      onChange={onChange}
      size="small"
      placeholder={placeholder}
      inputProps={{ 'aria-label': ariaLabel || placeholder }}
      InputProps={{
        startAdornment: (
          <Box sx={{ display: 'flex', alignItems: 'center', pr: 1, color: 'text.secondary' }} aria-hidden="true">
            <FiSearch />
          </Box>
        ),
      }}
      sx={{ minWidth: 260 }}
    />
  );
}

export default React.memo(SearchBar);
