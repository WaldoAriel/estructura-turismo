import { Box } from '@mui/material'
import BreadcrumbsNav, { BreadcrumbItem } from './BreadcrumbsNav'

export interface BreadcrumbsBarProps {
  items: BreadcrumbItem[]
}

export default function BreadcrumbsBar({ items }: BreadcrumbsBarProps) {
  return (
    <Box
      sx={{
        position: 'sticky',
        top: { xs: 64, sm: 72, md: 96 },
        zIndex: 50,
        backgroundColor: 'rgba(0, 151, 172, 0.72)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        py: 1,
        width: '100vw',
        marginLeft: 'calc(50% - 50vw)',
        overflowX: 'hidden',
        mb: 2,
      }}
    >
      <BreadcrumbsNav items={items} />
    </Box>
  )
}