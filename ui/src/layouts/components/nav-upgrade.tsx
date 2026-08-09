import type { StackProps } from '@mui/material/Stack';

import { useCallback } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

export function NavUpgrade({ sx, ...other }: StackProps) {
  const handleUpdate = useCallback(() => {
    localStorage.removeItem('initData');
    window.location.reload();
  }, []);

  return (
    <Box
      display="flex"
      alignItems="center"
      flexDirection="column"
      sx={{ mb: 4, textAlign: 'center', ...sx }}
      {...other}
    >
      <Button
        onClick={handleUpdate}
        variant="contained"
        color="inherit"
      >
        Обновить данные
      </Button>
    </Box>
  );
}
