import { Box, Typography, Container, TextField, Pagination, Chip, Stack, Breadcrumbs, Link, Icon } from '@mui/material'
import { Search as SearchIcon } from '@mui/icons-material'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Link as RouterLink, useSearchParams } from 'react-router-dom'
import { gastronomia, gastronomiaCATEGORIES, getCountByCategory, searchGastronomia, introText } from '../data/gastronomiaData'
import EstablecimientoCard from '../components/EstablecimientoCard'
import { FADE_UP_CHILD, SPRING_STANDARD, STAGGER_FAST } from '../config/animations'
import { municipalPalette } from '../config/theme'
import Footer from '../components/Footer'

const PER_PAGE = 12

const gastronomiaCategoryColors: Record<string, string> = {
  restaurante: municipalPalette.orange,
  restobares: '#9C27B0',
  'comidas para llevar': '#009688',
  'pizzería': municipalPalette.amber,
  cafetería: '#795548',
  heladería: municipalPalette.clay,
  'alfajores y delicias artesanales': municipalPalette.limeGreen,
}

export default function Gastronomia() {
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [page, setPage] = useState(1)

  useEffect(() => {
    const tipo = searchParams.get('tipo')
    if (tipo) {
      const match = gastronomiaCATEGORIES.find((c) => c.key.toLowerCase() === tipo.toLowerCase())
      if (match) {
        setSelectedCategory(match.key)
        setPage(1)
      }
    }
  }, [searchParams])

  const filtered = query.trim().length >= 2
    ? searchGastronomia(query).filter((a) => !selectedCategory || a.categoria === selectedCategory)
    : selectedCategory
      ? gastronomia.filter((a) => a.categoria === selectedCategory)
      : gastronomia
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const pageItems = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const handleQueryChange = (val: string) => {
    setQuery(val)
    setPage(1)
  }

  const handleCategoryClick = (key: string) => {
    setSelectedCategory((prev) => (prev === key ? null : key))
    setPage(1)
  }

  return (
    <>
      <Box
        sx={{
          position: 'relative',
          pt: { xs: 14, sm: 16, md: 18 },
          pb: { xs: 12, md: 18 },
          mb: { xs: 4, md: 6 },
          backgroundImage: 'url("https://municipiosantarosa.com.ar/assets/images/gastronomia-1.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'url("/bg-texture.svg")',
            opacity: 0.08,
            pointerEvents: 'none',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.25) 100%)',
            pointerEvents: 'none',
          }}
        />
        <Container maxWidth="lg" sx={{ position: 'relative', px: { xs: 2, sm: 3, md: 4 }, textAlign: 'center' }}>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={SPRING_STANDARD}>
            <Typography
              variant="h2"
              component="h1"
              sx={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: { xs: '2rem', sm: '2.75rem', md: '3.5rem' },
                color: '#FFFFFF',
                mb: 3,
                letterSpacing: '-0.02em',
                lineHeight: 1.05,
              }}
            >
              Gastronomía
              <Box component="span" sx={{ display: 'block', color: 'rgba(255,255,255,0.9)' }}>
                en Santa Rosa
              </Box>
            </Typography>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={SPRING_STANDARD}>
            <Typography
              variant="body1"
              sx={{
                color: 'rgba(248, 245, 243, 0.9)',
                maxWidth: 700,
                mx: 'auto',
                lineHeight: 1.7,
                fontSize: { xs: '1rem', sm: '1.1rem' },
              }}
            >
              {introText}
            </Typography>
          </motion.div>
        </Container>
      </Box>

      <section style={{ padding: 'var(--spacing-xl) 0', background: 'var(--color-background)' }}>
        <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
          <Box
            sx={{
              position: 'sticky',
              top: 120,
              zIndex: 50,
              backgroundColor: 'rgba(0, 0, 0, 0.3)',
              py: 1,
              width: '100%',
              left: 0,
              right: 0,
              mb: 2,
            }}
          >
            <Breadcrumbs
              aria-label="breadcrumb"
              separator={<Icon style={{ fontSize: 16, color: 'rgba(255,255,255,0.6)' }} />}
              sx={{ mb: 0, justifyContent: 'center' }}
            >
              <Link component={RouterLink} to="/" underline="hover" sx={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.85rem' }}>
                Inicio
              </Link>
              <Link component={RouterLink} to="/gastronomia" underline="hover" sx={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.85rem' }}>
                Dónde Comer
              </Link>
            </Breadcrumbs>
          </Box>
          <motion.div initial="hidden" animate="visible" variants={STAGGER_FAST}>
            <motion.div variants={FADE_UP_CHILD} transition={SPRING_STANDARD}>
              <Box sx={{ mb: 5, maxWidth: 640, mx: 'auto', textAlign: 'center' }}>
                <TextField
                  placeholder="Buscá locales por nombre, dirección o teléfono..."
                  value={query}
                  onChange={(e) => handleQueryChange(e.target.value)}
                  fullWidth
                  size="medium"
                  sx={{
                    mb: 2,
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 14,
                      backgroundColor: '#FFFFFF',
                      boxShadow: 'var(--shadow-md)',
                      '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--color-primary)' },
                      '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderWidth: 2, borderColor: 'var(--color-primary)' },
                    },
                  }}
                  InputProps={{ startAdornment: <SearchIcon style={{ color: 'var(--color-text-secondary)' }} sx={{ mr: 1 }} /> }}
                />
                <Typography variant="body2" color="text.secondary">
                  {filtered.length} {filtered.length === 1 ? 'local encontrado' : 'locales encontrados'}
                </Typography>
              </Box>
            </motion.div>

            <motion.div variants={FADE_UP_CHILD} transition={SPRING_STANDARD}>
              <Stack direction="row" gap={1} flexWrap="wrap" justifyContent="center" sx={{ mb: 5 }}>
                {gastronomiaCATEGORIES.map((cat) => {
                  const color = gastronomiaCategoryColors[cat.key] || municipalPalette.turquoise
                  const isActive = selectedCategory === cat.key
                  return (
                    <Chip
                      key={cat.key}
                      label={`${cat.icon} ${cat.label} (${getCountByCategory(cat.key)})`}
                      size="small"
                      onClick={() => handleCategoryClick(cat.key)}
                      sx={{
                        backgroundColor: isActive ? color : `${color}20`,
                        color: isActive ? '#FFFFFF' : color,
                        border: `1.5px solid ${color}`,
                        fontWeight: 700,
                        fontSize: '0.78rem',
                        cursor: 'pointer',
                        transition: 'all 160ms cubic-bezier(0.23, 1, 0.32, 1)',
                        '&:hover': {
                          backgroundColor: color,
                          color: '#FFFFFF',
                          transform: 'translateY(-1px)',
                        },
                      }}
                    />
                  )
                })}
              </Stack>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={STAGGER_FAST}
              key={page}
            >
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: {
                    xs: '1fr',
                    sm: 'repeat(2, 1fr)',
                    md: 'repeat(3, 1fr)',
                    lg: 'repeat(4, 1fr)',
                  },
                  gap: { xs: 2, md: 2.5 },
                }}
              >
                {pageItems.map((item) => (
                  <EstablecimientoCard
                    key={item.id}
                    item={item}
                    guideType="gastronomia"
                    categoryColor={gastronomiaCategoryColors[item.categoria] || municipalPalette.turquoise}
                  />
                ))}
              </Box>
            </motion.div>

            {totalPages > 1 && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
                <Pagination
                  count={totalPages}
                  page={page}
                  onChange={(_, p) => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                  color="primary"
                  sx={{ '& .MuiPaginationItem-root': { borderRadius: 10, fontWeight: 600 } }}
                />
              </Box>
            )}
          </motion.div>
        </Container>
      </section>

      <Footer />
    </>
  )
}