'use client';

import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  Chip,
  List,
  ListItem,
  ListItemText,
  Divider,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import LockIcon from '@mui/icons-material/Lock';
import type { MenuWithItems } from '../lib/types';
import { formatMoney } from '../lib/money';

interface MenuCardProps {
  menu: MenuWithItems;
  onEdit: () => void;
  isLoading: boolean;
}

export default function MenuCard({ menu, onEdit, isLoading }: MenuCardProps) {
  const formattedDate = new Date(menu.date).toLocaleDateString('vi-VN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" component="h2" sx={{ fontSize: '22px', fontWeight: 'bold' }}>
            📋 Menu hôm nay
          </Typography>
          {menu.isLocked && (
            <Chip
              icon={<LockIcon />}
              label="Locked"
              color="error"
              size="small"
            />
          )}
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Menu: <strong>{menu.creatorName}</strong>
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          Ngày tạo: {formattedDate}
        </Typography>

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle2" gutterBottom>
          Danh sách món ({menu.items.filter((i) => !i.isArchived).length} món):
        </Typography>

        <List dense disablePadding>
          {menu.items
            .filter((item) => !item.isArchived)
            .map((item, index) => (
              <ListItem key={item.id} disablePadding sx={{ py: 0.5 }}>
                <ListItemText
                  primary={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography
                        component="span"
                        variant="body2"
                        color="text.secondary"
                        sx={{ minWidth: 20 }}
                      >
                        {index + 1}.
                      </Typography>
                      <Typography component="span" variant="body1">
                        {item.name}
                      </Typography>
                      {item.notes && (
                        <Typography
                          component="span"
                          variant="body2"
                          color="text.secondary"
                        >
                          + {item.notes}
                        </Typography>
                      )}
                      {item.price !== null && (
                        <Typography
                          component="span"
                          variant="body2"
                          color="text.secondary"
                        >
                          · {formatMoney(item.price)}
                        </Typography>
                      )}
                      {item.maxQuantity !== null && (
                        <Chip
                          size="small"
                          variant="outlined"
                          label={`Tối đa ${item.maxQuantity}`}
                        />
                      )}
                    </Box>
                  }
                />
              </ListItem>
            ))}
        </List>
      </CardContent>

      <CardActions sx={{ p: 2, pt: 0 }}>
        <Button
          size="small"
          startIcon={<EditIcon />}
          onClick={onEdit}
          disabled={isLoading || menu.isLocked}
        >
          Sửa menu
        </Button>
      </CardActions>
    </Card>
  );
}
