import { Box, Typography, Container, Card, CardContent, Breadcrumbs, Link, Chip, Icon } from '@mui/material'
import { motion } from 'framer-motion'
import { Link as RouterLink, useParams } from 'react-router-dom'
import {
  visitarCategories,
  visitarCategoryGradients,
  visitarSubcategoryGradients,
  type HacerItem,
  type VisitSubcategory,
  type VisitCategory,
} from '../data/hacerData'
import { SPRING_STANDARD, STAGGER_FAST, FADE_UP_CHILD } from '../config/animations'
import { municipalGradients, municipalPalette } from '../config/theme'
import Gallery from '../components/Gallery'
import Footer from '../components/Footer'

export default function VisitarDetalle() {
  const { category, subcategory, item: itemParam } = useParams<{
    category: string
    subcategory: string
    item: string
  }>()

  const categoryData: VisitCategory | undefined = visitarCategories.find((c) => c.name === category)

  if (!categoryData) {
    return (
      <Container maxWidth="lg" sx={{ py: 8, mt: { xs: 8, sm: 10, md: 12 } }}>
        <Typography variant="h5" color="error">
          Categoría no encontrada
        </Typography>
      </Container>
    )
  }

  const allItems: HacerItem[] = []
  if (categoryData.items) {
    allItems.push(...categoryData.items)
  }
  categoryData.subcategories?.forEach((sub) => {
    if (sub.items) {
      allItems.push(...sub.items)
    }
  })

  type ListEntry = HacerItem & { __subcategorySlug?: string }

  let singleItem: HacerItem | null = null
  let itemsToShow: ListEntry[] = []
  let currentLabel: string = categoryData.label
  let currentSubcategory: VisitSubcategory | undefined
  let breadcrumbs: { label: string; href?: string }[] = [
    { label: 'Inicio', href: '/' },
    { label: 'Qué Visitar', href: '/visitar' },
    { label: categoryData.label },
  ]

  const slugify = (text: string): string => {
    return text
      .toLowerCase()
      .replace(/[áàâäãå]/g, 'a')
      .replace(/[éèêë]/g, 'e')
      .replace(/[íìîï]/g, 'i')
      .replace(/[óòôöõ]/g, 'o')
      .replace(/[úùûü]/g, 'u')
      .replace(/ñ/g, 'n')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
  }

  const foundItemBySlug = (slug: string, items: HacerItem[]): HacerItem | undefined => {
    return items.find((i) => slugify(i.title) === slug)
  }

  const foundSubcategoryBySlug = (slug: string): VisitSubcategory | undefined => {
    return categoryData.subcategories?.find((s) => slugify(s.label) === slug)
  }

  const baseBreadcrumbs = [
    { label: 'Inicio', href: '/' },
    { label: 'Qué Visitar', href: '/visitar' },
    { label: categoryData.label, href: `/visitar/${categoryData.name}` },
  ]

  const resolveItem = (item: HacerItem) => {
    const catSub = categoryData.subcategories?.find((s) => s.items?.some((i) => i.title === item.title))
    breadcrumbs = [...baseBreadcrumbs]
    if (catSub) {
      breadcrumbs.push({ label: catSub.label, href: `/visitar/${categoryData.name}/${slugify(catSub.label)}` })
      currentSubcategory = catSub
    }
    if (item.children && item.children.length > 0) {
      itemsToShow = item.children
      currentLabel = item.title
      singleItem = item
      breadcrumbs.push({ label: item.title })
    } else {
      singleItem = item
      itemsToShow = [item]
      breadcrumbs.push({ label: item.title })
      currentLabel = item.title
    }
  }

  const resolveSubcategory = (sub: VisitSubcategory) => {
    const introItems: ListEntry[] =
      sub.label === 'Costanera y Balnearios'
        ? [
          {
            title: 'Nuestra Costanera',
            description:
              'La costanera del río Santa Rosa es el eje recreativo principal de la ciudad. Combina la preservación del ecosistema serrano con infraestructura de mantenimiento, cartelería indicativa y depósitos de residuos. Su recorrido, adaptado para peatones, ciclistas y vehículos, articula balnearios y paseos como la Rambla de las Fuentes, la Plaza de la Familia y el Paseo del Remanso.',
            category: categoryData.name,
            gallery: ['https://municipiosantarosa.com.ar/assets/images/costanera-1.jpg'],
          },
          {
            title: 'Río Santa Rosa',
            description:
              'El Río Santa Rosa es uno de los principales atractivos naturales de Santa Rosa de Calamuchita y un lugar ideal para disfrutar del aire libre durante todo el año. <br>Su recorrido atraviesa la ciudad y ofrece distintos espacios para descansar, disfrutar de sus balnearios y caminar junto a la costanera o simplemente contemplar el paisaje serrano. <br>Sus aguas, el entorno natural y los espacios recreativos convierten al río en un punto de encuentro para familias, amigos y visitantes. <br>¡Vení a disfrutar del Río Santa Rosa y conectá con la naturaleza!',
            category: categoryData.name,
            gallery: ['https://municipiosantarosa.com.ar/assets/images/rio-01.jpeg'],
          },
        ]
        : []
    itemsToShow = [...introItems, ...(sub.items || [])]
    currentLabel = sub.label
    currentSubcategory = sub
    breadcrumbs = [...baseBreadcrumbs, { label: sub.label }]
  }

  const paramToResolve = itemParam || subcategory
  const slugToResolve: string | undefined = paramToResolve

  if (slugToResolve) {
    const resolvedItem = foundItemBySlug(slugToResolve, allItems)
    const resolvedSub = foundSubcategoryBySlug(slugToResolve)
    if (resolvedSub) {
      resolveSubcategory(resolvedSub)
    } else if (resolvedItem) {
      resolveItem(resolvedItem)
    }
  } else {
    itemsToShow = []
    if (categoryData.name === 'naturaleza') {
      itemsToShow.push({
        title: 'Caminatas',
        description:
          'Las caminatas por la extensa costanera representan una de las mejores opciones para apreciar la riqueza paisajística del río Santa Rosa. Cientos de turistas y vecinos eligen diariamente este recorrido para su esparcimiento, disfrutando de la naturaleza local mientras realizan diversas actividades al aire libre. Actualmente, este entorno ofrece un paseo integrado mediante puentes y pasarelas peatonales. El recorrido articula sectores de esparcimiento clave como la Rambla de las Fuentes, la Plaza de la familia y el "Paseo del Remanso", infraestructuras modernas diseñadas para potenciar y poner en valor el paisaje natural.',
        category: categoryData.name,
        gallery: ['https://municipiosantarosa.com.ar/assets/images/caminata-1.jpg'],
      })
    }
    itemsToShow.push(
      ...(categoryData.items || []),
      ...(categoryData.subcategories || []).map((sub) => ({
        title: sub.label,
        description: sub.description || '',
        category: categoryData.name,
        __subcategorySlug: slugify(sub.label),
        gallery: sub.label === 'Costanera y Balnearios'
          ? ['https://municipiosantarosa.com.ar/assets/images/rio-01.jpeg']
          : sub.label === 'Atractivos Culturales'
            ? ['https://municipiosantarosa.com.ar/assets/images/calicanto-3.jpg']
            : sub.label === 'Esparcimiento'
              ? ['https://municipiosantarosa.com.ar/assets/images/esparcimiento-2.jpg']
              : sub.label === 'Artesanos'
                ? ['https://municipiosantarosa.com.ar/assets/images/artesanos-1.png']
                : sub.label === 'Camino del Productor'
                  ? ['https://municipiosantarosa.com.ar/assets/images/artesanos-1.jpg']
                  : undefined,
      })),
    )
  }

  const baseGradient = visitarCategoryGradients[categoryData.label] || municipalGradients.ocean
  const subGradient = visitarSubcategoryGradients[currentLabel as string]
  const gradient = subGradient || baseGradient
  const isComplejoLaEstancia = (singleItem as HacerItem | null)?.title === 'Complejo La Estancia'
  const isMiradorDelValle = (singleItem as HacerItem | null)?.title === 'Mirador del Valle'
  const isPaseoDelRemanso = (singleItem as HacerItem | null)?.title === 'Paseo del Remanso'

  return (
    <>
      <Box
        sx={{
          position: 'relative',
          pt: { xs: 14, sm: 16, md: 18 },
          pb: { xs: 12, md: 18 },
          mb: { xs: 4, md: 6 },
          ...(isMiradorDelValle
            ? {
              backgroundImage: 'url("https://municipiosantarosa.com.ar/assets/images/mirador-1.jpg")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }
            : isPaseoDelRemanso
              ? {
                  backgroundImage: 'url("https://municipiosantarosa.com.ar/assets/images/remanso-1.JPG")',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                }
              : isComplejoLaEstancia
            ? {
              backgroundImage: 'url("https://municipiosantarosa.com.ar/assets/images/estancia-1.jpg")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }
              : categoryData.name === 'naturaleza' || categoryData.name === 'cultura' || categoryData.name === 'paseos'
                ? {
                  backgroundImage: categoryData.name === 'cultura'
                    ? 'url("https://municipiosantarosa.com.ar/assets/images/calicanto-1.jpeg")'
                    : categoryData.name === 'paseos'
                      ? 'url("https://municipiosantarosa.com.ar/assets/images/centro-1.jpg")'
                      : 'url("https://municipiosantarosa.com.ar/assets/images/naturaleza-h.jpg")',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                }
                : { background: municipalGradients.principal }),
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
        {((categoryData.name === 'naturaleza' || categoryData.name === 'cultura' || categoryData.name === 'paseos') || isComplejoLaEstancia || isMiradorDelValle || isPaseoDelRemanso) && (
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.25) 100%)',
              pointerEvents: 'none',
            }}
          />
        )}
        <Container maxWidth="lg" sx={{ position: 'relative', px: { xs: 2, sm: 3, md: 4 }, textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING_STANDARD, delay: 0.02 }}
          >
            <Typography
              variant="h2"
              component="h1"
              sx={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: { xs: '2rem', sm: '2.75rem', md: '3.5rem' },
                color: 'rgba(255, 255, 255, 0.73)',
                mb: 3,
                letterSpacing: '-0.02em',
                lineHeight: 1.05,
              }}
            >
              {currentLabel}
            </Typography>
          </motion.div>

          {!singleItem && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING_STANDARD, delay: 0.04 }}
            >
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
                {(() => {
                  const desc: string = categoryData.description
                  const sub = currentSubcategory as VisitSubcategory | undefined
                  if (sub && sub.description) {
                    return sub.description
                  }
                  return desc
                })()}
              </Typography>
            </motion.div>
          )}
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
              {breadcrumbs.map((bc, idx) =>
                bc.href ? (
                  <Link key={idx} component={RouterLink} to={bc.href} underline="hover" sx={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.85rem' }}>
                    {bc.label}
                  </Link>
                ) : (
                  <Typography key={idx} sx={{ color: '#FFFFFF', fontSize: '0.85rem', fontWeight: 600 }}>
                    {bc.label}
                  </Typography>
                )
              )}
            </Breadcrumbs>
          </Box>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={STAGGER_FAST}
          >
            {itemsToShow.map((item: ListEntry, index: number) => {
              const isChildItem = item.children && singleItem?.children !== item.children
              const isSingle = singleItem && !singleItem.children?.length
              const isEven = index % 2 === 0

              if (isChildItem) {
                return (
                  <motion.div key={item.title} variants={FADE_UP_CHILD} transition={SPRING_STANDARD}>
                    <Box
                      sx={{
                        mb: { xs: 4, md: 6 },
                        position: 'relative',
                        borderRadius: 'var(--border-radius-lg)',
                        boxShadow: 'var(--shadow-md)',
                        border: '1px solid var(--color-border)',
                      }}
                    >
                      <Box
                        sx={{
                          display: 'grid',
                          gridTemplateColumns: { xs: '1fr', md: isEven ? '3fr 2fr' : '2fr 3fr' },
                          borderRadius: 'var(--border-radius-lg)',
                          minHeight: { xs: 260, md: 320 },
                          border: '1px solid var(--color-border)',
                          backgroundColor: 'var(--color-surface)',
                        }}
                      >
                        <Box
                          sx={{
                            position: 'relative',
                            minWidth: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            p: { xs: 3, md: 4 },
                            ...(!isEven ? { order: { xs: 1, md: 2 } } : {}),
                            backgroundImage: item.gallery?.[0] ? `url("${item.gallery[0]}")` : gradient,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat',
                          }}
                        >
                          {!item.gallery?.[0] && (
                            <>
                              <Box
                                sx={{
                                  position: 'absolute',
                                  inset: 0,
                                  background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.12) 0%, transparent 70%)',
                                }}
                              />
                              <Box
                                sx={{
                                  position: 'relative',
                                  width: 80,
                                  height: 80,
                                  borderRadius: '50%',
                                  background: 'rgba(255,255,255,0.85)',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
                                }}
                              >
                                <Typography
                                  variant="h3"
                                  sx={{
                                    color: 'var(--color-text-primary)',
                                    fontWeight: 800,
                                    fontFamily: 'var(--font-display)',
                                  }}
                                >
                                  {item.title[0]}
                                </Typography>
                              </Box>
                            </>
                          )}
                        </Box>

                        <Box
                          sx={{
                            p: { xs: 3, md: 4 },
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            backgroundColor: 'var(--color-surface)',
                            ...(isEven ? { order: { xs: 1, md: 2 } } : {}),
                          }}
                        >
                          <Typography
                            variant="h5"
                            component="h3"
                            sx={{
                              fontFamily: 'var(--font-display)',
                              fontWeight: 700,
                              mb: 2,
                              color: 'var(--color-text-primary)',
                              fontSize: { xs: '1.4rem', md: '1.75rem' },
                            }}
                          >
                            {item.title}
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{
                              color: 'var(--color-text-secondary)',
                              lineHeight: 1.7,
                              mb: 3,
                              maxWidth: { md: 320 },
                            }}
                          >
                            {item.description}
                          </Typography>
                          <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap', alignItems: 'center' }}>
                            <Chip
                              label={`+${item.children!.length} lugares`}
                              size="small"
                              sx={{
                                backgroundColor: `rgba(${parseInt(municipalPalette.orange.slice(1, 3), 16)}, ${parseInt(municipalPalette.orange.slice(3, 5), 16)}, ${parseInt(municipalPalette.orange.slice(5, 7), 16)}, 0.1)`,
                                color: municipalPalette.amber,
                                fontWeight: 600,
                                fontSize: '0.75rem',
                              }}
                            />
                            <Link
                              component={RouterLink}
                              to={`/visitar/${categoryData.name}/${slugify(currentSubcategory?.label || categoryData.label)}/${slugify(item.title)}`}
                              underline="none"
                              sx={{
                                color: 'var(--color-secondary)',
                                fontWeight: 600,
                                fontSize: '0.85rem',
                                cursor: 'pointer',
                                display: 'inline-flex',
                                alignItems: 'center',
                              }}
                            >
                              Ver lugares →
                            </Link>
                          </Box>
                        </Box>
                      </Box>
                    </Box>
                  </motion.div>
                )
              }

              if (isSingle) {
                return (
                  <motion.div key={item.title} variants={FADE_UP_CHILD} transition={SPRING_STANDARD}>
                    <Card
                      sx={{
                        mb: { xs: 4, md: 6 },
                        boxShadow: 'var(--shadow-md)',
                        border: '1px solid var(--color-border)',
                        borderRadius: 'var(--border-radius-lg)',
                      }}
                    >
                      {item.gallery && item.gallery.length > 0 ? (
                        <Gallery images={item.gallery} title={item.title} fullHeight />
                      ) : (
                        <Box
                          sx={{
                            height: { xs: 200, sm: 260, md: 320 },
                            width: '100%',
                            background: gradient,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            position: 'relative',
                          }}
                        >
                          <Box
                            sx={{
                              position: 'absolute',
                              inset: 0,
                              background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.15) 0%, transparent 70%)',
                            }}
                          />
                          <Typography
                            variant="h2"
                            sx={{
                              color: 'var(--color-text-primary)',
                              fontWeight: 800,
                              fontFamily: 'var(--font-display)',
                              position: 'relative',
                            }}
                          >
                            {item.title}
                          </Typography>
                        </Box>
                      )}
                      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                        <Typography variant="h5" component="h2" sx={{ fontFamily: 'var(--font-display)', fontWeight: 700, mb: 2, color: 'var(--color-text-primary)', fontSize: { xs: '1.5rem', md: '2rem' } }}>
                          {item.title}
                        </Typography>
                        <Typography
                          component="div"
                          variant="body1"
                          color="text.secondary"
                          sx={{ lineHeight: 1.8, mb: 3, maxWidth: 800, whiteSpace: 'pre-line' }}
                          dangerouslySetInnerHTML={{ __html: item.description }}
                        />

                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 3 }}>
                          {item.address && (
                            <Typography variant="body2" color="text.secondary">
                              <strong>📍 Dirección:</strong> {item.address}
                            </Typography>
                          )}
                          {item.phone && (
                            <Typography variant="body2" color="text.secondary">
                              <strong>📞 Teléfono:</strong> {item.phone}
                            </Typography>
                          )}
                          {item.web && (
                            <Typography variant="body2" color="text.secondary">
                              <strong>🌐 Web:</strong> {item.web}
                            </Typography>
                          )}
                          {item.hours && (
                            <Typography variant="body2" color="text.secondary">
                              <strong>⏰ Horarios:</strong> {item.hours}
                            </Typography>
                          )}
                          {item.recommendations && (
                            <Typography variant="body2" color="text.secondary">
                              <strong>⚠️ </strong> {item.recommendations}
                            </Typography>
                          )}
                        </Box>

                        <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap', mb: 2 }}>
                          {item.difficulty && (
                            <Chip label={`Dificultad: ${item.difficulty}`} size="small" variant="outlined" sx={{ fontSize: '0.75rem' }} />
                          )}
                          {item.duration && (
                            <Chip label={`Duración: ${item.duration}`} size="small" variant="outlined" sx={{ fontSize: '0.75rem' }} />
                          )}
                          {item.distance && (
                            <Chip label={`Distancia: ${item.distance}`} size="small" variant="outlined" sx={{ fontSize: '0.75rem' }} />
                          )}
                          {item.category === 'senderismo' && item.price && (
                            <Chip
                              label={`Precio: $${item.price}`}
                              size="small"
                              sx={{
                                backgroundColor: `rgba(${parseInt(municipalPalette.green.slice(1, 3), 16)}, ${parseInt(municipalPalette.green.slice(3, 5), 16)}, ${parseInt(municipalPalette.green.slice(5, 7), 16)}, 0.1)`,
                                color: municipalPalette.limeGreen,
                                fontSize: '0.75rem',
                              }}
                            />
                          )}
                        </Box>

                        {item.mapUrl && (
                          <Box sx={{ mt: 1.5 }}>
                            <Link href={item.mapUrl} target="_blank" rel="noopener noreferrer" underline="none">
                              <Chip
                                label="Ver en Google Maps"
                                size="small"
                                sx={{
                                  backgroundColor: 'var(--color-primary)1A',
                                  color: 'var(--color-primary)',
                                  cursor: 'pointer',
                                }}
                              />
                            </Link>
                          </Box>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              }

              return (
                <motion.div key={item.title} variants={FADE_UP_CHILD} transition={SPRING_STANDARD}>
                  <Box
                    sx={{
                      mb: { xs: 4, md: 6 },
                      position: 'relative',
                      borderRadius: 'var(--border-radius-lg)',
                      overflow: 'hidden',
                      boxShadow: 'var(--shadow-md)',
                      border: '1px solid var(--color-border)',
                    }}
                  >
                    <Box
                      sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', md: isEven ? '3fr 2fr' : '2fr 3fr' },
                        borderRadius: 'var(--border-radius-lg)',
                        overflow: 'hidden',
                        minHeight: { xs: 260, md: 320 },
                        backgroundColor: 'var(--color-surface)',
                      }}
                    >
                      <Box
                        sx={{
                          position: 'relative',
                          minWidth: 0,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          p: { xs: 3, md: 4 },
                          ...(!isEven ? { order: { xs: 1, md: 2 } } : {}),
                          backgroundImage: item.gallery?.[0] ? `url("${item.gallery[0]}")` : gradient,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center',
                          backgroundRepeat: 'no-repeat',
                        }}
                      >
                        {!item.gallery?.[0] && (
                          <>
                            <Box
                              sx={{
                                position: 'absolute',
                                inset: 0,
                                background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.12) 0%, transparent 70%)',
                              }}
                            />
                            <Box
                              sx={{
                                position: 'relative',
                                width: 80,
                                height: 80,
                                borderRadius: '50%',
                                background: 'rgba(255,255,255,0.85)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
                              }}
                            >
                              <Typography
                                variant="h3"
                                sx={{
                                  color: 'var(--color-text-primary)',
                                  fontWeight: 800,
                                  fontFamily: 'var(--font-display)',
                                }}
                              >
                                {item.title[0]}
                              </Typography>
                            </Box>
                          </>
                        )}
                      </Box>

                      <Box
                        sx={{
                          p: { xs: 3, md: 4 },
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'center',
                          backgroundColor: 'var(--color-surface)',
                          ...(isEven ? { order: { xs: 1, md: 2 } } : {}),
                        }}
                      >
                        {item.subcategory && (
                          <Chip
                            label={item.subcategory}
                            size="small"
                            sx={{
                              mb: 1,
                              backgroundColor: `rgba(${parseInt(municipalPalette.turquoise.slice(1, 3), 16)}, ${parseInt(municipalPalette.turquoise.slice(3, 5), 16)}, ${parseInt(municipalPalette.turquoise.slice(5, 7), 16)}, 0.1)`,
                              color: municipalPalette.teal,
                              fontWeight: 600,
                              fontSize: '0.75rem',
                              alignSelf: 'flex-start',
                            }}
                          />
                        )}
                        <Typography
                          variant="h5"
                          component="h3"
                          sx={{
                            fontFamily: 'var(--font-display)',
                            fontWeight: 700,
                            mb: 2,
                            color: 'var(--color-text-primary)',
                            fontSize: { xs: '1.4rem', md: '1.75rem' },
                          }}
                        >
                          {item.title}
                        </Typography>
                        <Typography
                          component="div"
                          variant="body2"
                          sx={{
                            color: 'var(--color-text-secondary)',
                            lineHeight: 1.7,
                            mb: 3,
                            whiteSpace: 'pre-line',
                          }}
                          dangerouslySetInnerHTML={{ __html: item.description }}
                        />

                        <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap', alignItems: 'center' }}>
                          {item.address && (
                            <Typography variant="body2" color="text.secondary">
                              <strong>📍 Dirección:</strong> {item.address}
                            </Typography>
                          )}
                          {item.phone && (
                            <Typography variant="body2" color="text.secondary">
                              <strong>📞 Teléfono:</strong> {item.phone}
                            </Typography>
                          )}
                          {item.hours && (
                            <Typography variant="body2" color="text.secondary">
                              <strong>⏰ Horarios:</strong> {item.hours}
                            </Typography>
                          )}
                          {item.web && (
                            <Typography variant="body2" color="text.secondary">
                              <strong>🌐 Web:</strong>{' '}
                              <Link
                                href={item.web.startsWith('http') ? item.web : `https://${item.web}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                underline="hover"
                                sx={{
                                  color: 'var(--color-secondary)',
                                  fontWeight: 600,
                                  cursor: 'pointer',
                                }}
                              >
                                {item.web}
                              </Link>
                            </Typography>
                          )}
                        </Box>

                        {item.mapUrl && (
                          <Box sx={{ mt: 1.5 }}>
                            <Link href={item.mapUrl} target="_blank" rel="noopener noreferrer" underline="none">
                              <Chip
                                label="Ver en Google Maps"
                                size="small"
                                sx={{
                                  backgroundColor: 'var(--color-primary)1A',
                                  color: 'var(--color-primary)',
                                  cursor: 'pointer',
                                }}
                              />
                            </Link>
                          </Box>
                        )}
                        {(item.__subcategorySlug ||
                          categoryData.subcategories?.some((s) => slugify(s.label) === slugify(item.title))) && (
                            <Box sx={{ mt: 1.5 }}>
                              <Link
                                component={RouterLink}
                                to={`/visitar/${categoryData.name}/${item.__subcategorySlug || slugify(item.title)}`}
                                underline="none"
                                sx={{
                                  color: 'var(--color-secondary)',
                                  fontWeight: 600,
                                  fontSize: '0.85rem',
                                }}
                              >
                                {categoryData.name === 'naturaleza' ? 'Ver balnearios →' : categoryData.name === 'cultura' ? 'Ver atractivos →' : 'Ver lugares →'}
                              </Link>
                            </Box>
                          )}
                      </Box>
                    </Box>
                  </Box>
                </motion.div>
              )
            })}
          </motion.div>
        </Container>
      </section>

      <Footer />
    </>
  )
}
