import { Breadcrumbs, Link, Typography } from '@mui/material'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import { Link as RouterLink } from 'react-router-dom'

export interface BreadcrumbItem {
  label: string
  href?: string
}

export default function BreadcrumbsNav({ items }: { items: BreadcrumbItem[] }) {
  return (
    <Breadcrumbs
      aria-label="breadcrumb"
      separator={<ChevronRightIcon fontSize="small" sx={{ color: 'rgba(255,255,255,0.6)' }} />}
      sx={{ pl: { xs: 4, sm: 8, md: 16 }, mb: 0 }}
    >
      {items.map((item, idx) => {
        const isFirst = idx === 0
        const isLast = idx === items.length - 1
        if (item.href) {
          return (
            <Link
              key={idx}
              component={RouterLink}
              to={item.href}
              underline="hover"
              sx={{
                color: isFirst ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.75)',
                fontWeight: isFirst ? 700 : 400,
                fontSize: '0.85rem',
              }}
            >
              {item.label}
            </Link>
          )
        }
        return (
          <Typography
            key={idx}
            sx={{
              color: isLast ? '#FFFFFF' : 'rgba(255,255,255,0.75)',
              fontWeight: isLast ? 700 : 400,
              fontSize: '0.85rem',
            }}
          >
            {item.label}
          </Typography>
        )
      })}
    </Breadcrumbs>
  )
}