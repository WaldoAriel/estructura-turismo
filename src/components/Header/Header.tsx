import { useState, useEffect, useRef, type ElementType } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link as RouterLink, useLocation } from 'react-router-dom'
import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
  Modal,
  Typography,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import CloseIcon from '@mui/icons-material/Close'
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined'
import DirectionsOutlinedIcon from '@mui/icons-material/DirectionsOutlined'
import MapOutlinedIcon from '@mui/icons-material/MapOutlined'
import FlightTakeoffOutlinedIcon from '@mui/icons-material/FlightTakeoffOutlined'
import LocalPhoneOutlinedIcon from '@mui/icons-material/LocalPhoneOutlined'
import PhotoLibraryOutlinedIcon from '@mui/icons-material/PhotoLibraryOutlined'
import HelpOutlineOutlinedIcon from '@mui/icons-material/HelpOutlineOutlined'
import MailOutlineOutlinedIcon from '@mui/icons-material/MailOutlineOutlined'
import PedalBikeOutlinedIcon from '@mui/icons-material/PedalBikeOutlined'
import NaturePeopleOutlinedIcon from '@mui/icons-material/NaturePeopleOutlined'
import HikingOutlinedIcon from '@mui/icons-material/HikingOutlined'
import HistoryEduOutlinedIcon from '@mui/icons-material/HistoryEduOutlined'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import {
  topMenuItems,
  dropdownMenuSections,
  type MenuItem as NavItem,
  type DropdownMenuSection,
} from './menuData'
import { SPRING_STANDARD } from '../../config/animations'
import { municipalPalette } from '../../config/theme'

const BANNER_STORAGE_KEY = 'bannerDismissed'
const HOVER_CLOSE_DELAY_MS = 160

const ICON_MAP: Record<string, ElementType> = {
  sobre: InfoOutlinedIcon,
  llegar: DirectionsOutlinedIcon,
  mapas: MapOutlinedIcon,
  agencias: FlightTakeoffOutlinedIcon,
  telefonos: LocalPhoneOutlinedIcon,
  galeria: PhotoLibraryOutlinedIcon,
  faq: HelpOutlineOutlinedIcon,
  contacto: MailOutlineOutlinedIcon,
  cicloturismo: PedalBikeOutlinedIcon,
  cabalgatas: NaturePeopleOutlinedIcon,
  senderismo: HikingOutlinedIcon,
  historia: HistoryEduOutlinedIcon,
}

function isPathActive(pathname: string, target?: string): boolean {
  if (!target) return false
  if (target === '/') return pathname === '/'
  return pathname === target || pathname.startsWith(`${target}/`)
}

function MobileDrawer({
  open,
  onClose,
  pathname,
}: {
  open: boolean
  onClose: () => void
  pathname: string
}) {
  const renderLeafLink = (item: NavItem, depth = 0) => {
    const active = isPathActive(pathname, item.href)
    const Icon = item.iconKey ? ICON_MAP[item.iconKey] : undefined
    return (
      <ListItem key={`${item.label}-${item.href ?? ''}`} disablePadding>
        <ListItemButton
          component={RouterLink}
          to={item.href || '/'}
          onClick={onClose}
          selected={active}
          sx={{
            pl: 2.5 + depth * 2,
            py: 1,
            borderRadius: '8px',
            mx: 1,
            mb: 0.25,
            '&.Mui-selected': {
              backgroundColor: 'rgba(58, 171, 181, 0.14)',
              color: 'var(--color-primary-dark)',
              '&:hover': { backgroundColor: 'rgba(58, 171, 181, 0.2)' },
            },
          }}
        >
          {Icon && (
            <Icon
              sx={{
                fontSize: 19,
                mr: 1.5,
                color: active ? 'var(--color-primary-dark)' : 'text.secondary',
              }}
            />
          )}
          <ListItemText
            primary={item.label}
            primaryTypographyProps={{
              fontSize: depth === 0 ? '0.95rem' : '0.88rem',
              fontWeight: active ? 600 : depth === 0 ? 600 : 400,
            }}
          />
        </ListItemButton>
      </ListItem>
    )
  }

  const renderSection = (section: DropdownMenuSection) => {
    const sectionActive = isPathActive(pathname, section.basePath)
    return (
      <Accordion
        key={section.label}
        disableGutters
        elevation={0}
        defaultExpanded={sectionActive}
        sx={{
          backgroundColor: 'transparent',
          '&:before': { display: 'none' },
        }}
      >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon sx={{ color: sectionActive ? 'var(--color-primary-dark)' : 'text.secondary' }} />}
          sx={{
            minHeight: 48,
            px: 2.5,
            '&:hover': { backgroundColor: 'rgba(6, 40, 39, 0.04)' },
          }}
        >
          <Typography
            sx={{
              fontSize: '0.96rem',
              fontWeight: 600,
              color: sectionActive ? 'var(--color-primary-dark)' : 'var(--color-text-primary)',
            }}
          >
            {section.label}
          </Typography>
        </AccordionSummary>
        <AccordionDetails sx={{ p: 0, pb: 1 }}>
          <List disablePadding>
            {section.href && section.viewAllLabel && (
              <ListItem disablePadding>
                <ListItemButton
                  component={RouterLink}
                  to={section.href}
                  onClick={onClose}
                  sx={{
                    pl: 4,
                    py: 0.9,
                    mx: 1,
                    mb: 0.25,
                    borderRadius: '8px',
                    color: 'var(--color-primary-dark)',
                  }}
                >
                  <ListItemText
                    primary={section.viewAllLabel}
                    primaryTypographyProps={{ fontSize: '0.88rem', fontWeight: 600 }}
                  />
                  <ChevronRightIcon fontSize="small" />
                </ListItemButton>
              </ListItem>
            )}
            {section.children.map((child) => {
              if (!child.children || child.children.length === 0) {
                return renderLeafLink(child, 1)
              }
              const groupActive = isPathActive(pathname, child.href)
              return (
                <Accordion
                  key={child.label}
                  disableGutters
                  elevation={0}
                  defaultExpanded={groupActive}
                  sx={{ backgroundColor: 'transparent', '&:before': { display: 'none' } }}
                >
                  <AccordionSummary expandIcon={<ExpandMoreIcon fontSize="small" />} sx={{ minHeight: 40, pl: 4, pr: 2.5 }}>
                    <Typography
                      sx={{
                        fontSize: '0.88rem',
                        fontWeight: 600,
                        color: groupActive ? 'var(--color-primary-dark)' : 'var(--color-text-secondary)',
                      }}
                    >
                      {child.label}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ p: 0 }}>
                    <List disablePadding>
                      {child.href && (
                        <ListItem disablePadding>
                          <ListItemButton
                            component={RouterLink}
                            to={child.href}
                            onClick={onClose}
                            sx={{ pl: 5.5, py: 0.6, mx: 1, borderRadius: '8px', color: 'var(--color-primary-dark)' }}
                          >
                            <ListItemText
                              primary={`Ver ${child.label}`}
                              primaryTypographyProps={{ fontSize: '0.84rem', fontWeight: 600 }}
                            />
                          </ListItemButton>
                        </ListItem>
                      )}
                      {child.children.map((grandChild) => renderLeafLink(grandChild, 2))}
                    </List>
                  </AccordionDetails>
                </Accordion>
              )
            })}
          </List>
        </AccordionDetails>
      </Accordion>
    )
  }

  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: { xs: 296, sm: 320 },
          backgroundColor: 'var(--color-background)',
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 2.5,
          py: 2,
          background: 'linear-gradient(135deg, #091C21 0%, #0E4D59 100%)',
        }}
      >
        <Box
          component={RouterLink}
          to="/"
          onClick={onClose}
          aria-label="Volver al inicio"
          sx={{ display: 'inline-flex', alignItems: 'center' }}
        >
          <Box component="img" src="/logo-muni.svg" alt="Municipalidad de Santa Rosa de Calamuchita" sx={{ height: 32 }} />
        </Box>
        <IconButton aria-label="Cerrar menú" onClick={onClose} sx={{ color: '#FFFFFF' }}>
          <CloseIcon />
        </IconButton>
      </Box>

      <Box sx={{ flex: 1, overflowY: 'auto', py: 1.5 }} role="navigation" aria-label="Menú móvil">
        <List disablePadding>
          {topMenuItems.map((item) => renderLeafLink(item, 0))}
        </List>
        <Divider sx={{ my: 1.5, mx: 2.5, borderColor: 'var(--color-border)' }} />
        {dropdownMenuSections.map((section) => renderSection(section))}
      </Box>
    </Drawer>
  )
}

function MegaMenuPanel({
  section,
  pathname,
  onNavigate,
}: {
  section: DropdownMenuSection
  pathname: string
  onNavigate: () => void
}) {
  if (section.layout === 'info') {
    return (
      <Box sx={{ p: 2.5 }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(220px, 1fr))',
            gap: 0.75,
          }}
        >
          {section.children.map((item) => {
            const Icon = item.iconKey ? ICON_MAP[item.iconKey] : undefined
            const active = isPathActive(pathname, item.href)
            return (
              <Box
                key={item.label}
                component={RouterLink}
                to={item.href || '/'}
                onClick={onNavigate}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  px: 1.75,
                  py: 1.2,
                  borderRadius: '10px',
                  textDecoration: 'none',
                  color: active ? 'var(--color-primary-dark)' : 'var(--color-text-primary)',
                  backgroundColor: active ? 'rgba(58, 171, 181, 0.12)' : 'transparent',
                  transition: 'background-color 140ms ease, color 140ms ease',
                  '&:hover': {
                    backgroundColor: active ? 'rgba(58, 171, 181, 0.18)' : 'rgba(14, 152, 174, 0.08)',
                    color: 'var(--color-primary-dark)',
                  },
                }}
              >
                {Icon && (
                  <Icon
                    sx={{
                      fontSize: 20,
                      color: active ? municipalPalette.teal : 'var(--color-text-secondary)',
                      flexShrink: 0,
                    }}
                  />
                )}
                <Typography sx={{ fontSize: '0.92rem', fontWeight: active ? 600 : 500 }}>
                  {item.label}
                </Typography>
              </Box>
            )
          })}
        </Box>
      </Box>
    )
  }

  if (section.layout === 'hacer') {
    return (
      <Box sx={{ p: 2.5 }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 1,
            pb: 1.5,
            mb: 1.5,
            borderBottom: '1px solid var(--color-border)',
          }}
        >
          <Typography sx={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-text-secondary)' }}>
            Experiencias y actividades
          </Typography>
          {section.href && section.viewAllLabel && (
            <Box
              component={RouterLink}
              to={section.href}
              onClick={onNavigate}
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.25,
                fontSize: '0.86rem',
                fontWeight: 600,
                color: 'var(--color-primary-dark)',
                textDecoration: 'none',
                '&:hover': { textDecoration: 'underline' },
              }}
            >
              {section.viewAllLabel}
              <ChevronRightIcon sx={{ fontSize: 18 }} />
            </Box>
          )}
        </Box>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(240px, 1fr))',
            gap: 1,
          }}
        >
          {section.children.map((item) => {
            const Icon = item.iconKey ? ICON_MAP[item.iconKey] : undefined
            const active = isPathActive(pathname, item.href)
            return (
              <Box
                key={item.label}
                component={RouterLink}
                to={item.href || '/'}
                onClick={onNavigate}
                sx={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 1.5,
                  p: 1.5,
                  borderRadius: '10px',
                  textDecoration: 'none',
                  backgroundColor: active ? 'rgba(58, 171, 181, 0.12)' : 'transparent',
                  transition: 'background-color 140ms ease',
                  '&:hover': {
                    backgroundColor: active ? 'rgba(58, 171, 181, 0.18)' : 'rgba(14, 152, 174, 0.08)',
                  },
                }}
              >
                {Icon && (
                  <Box
                    sx={{
                      width: 36,
                      height: 36,
                      borderRadius: '10px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: 'rgba(58, 171, 181, 0.14)',
                      color: municipalPalette.teal,
                      flexShrink: 0,
                    }}
                  >
                    <Icon sx={{ fontSize: 20 }} />
                  </Box>
                )}
                <Box>
                  <Typography
                    sx={{
                      fontSize: '0.94rem',
                      fontWeight: 600,
                      color: active ? 'var(--color-primary-dark)' : 'var(--color-text-primary)',
                      lineHeight: 1.3,
                    }}
                  >
                    {item.label}
                  </Typography>
                  {item.description && (
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.82rem', mt: 0.25, lineHeight: 1.4 }}>
                      {item.description}
                    </Typography>
                  )}
                </Box>
              </Box>
            )
          })}
        </Box>
      </Box>
    )
  }

  // layout === 'visitar'
  return (
    <Box sx={{ p: 3 }}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          pb: 1.5,
          mb: 2,
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <Typography sx={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-text-secondary)' }}>
          Recorridos, naturaleza y patrimonio
        </Typography>
        {section.href && section.viewAllLabel && (
          <Box
            component={RouterLink}
            to={section.href}
            onClick={onNavigate}
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.25,
              fontSize: '0.86rem',
              fontWeight: 600,
              color: 'var(--color-primary-dark)',
              textDecoration: 'none',
              '&:hover': { textDecoration: 'underline' },
            }}
          >
            {section.viewAllLabel}
            <ChevronRightIcon sx={{ fontSize: 18 }} />
          </Box>
        )}
      </Box>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'minmax(200px, 1fr) minmax(190px, 1fr) minmax(280px, 1.45fr)',
          gap: 3,
        }}
      >
        {section.children.map((category) => {
          const children = category.children || []
          const useTwoCols = children.length > 6
          const catActive = isPathActive(pathname, category.href)
          return (
            <Box key={category.label}>
              <Box
                component={RouterLink}
                to={category.href || '/visitar'}
                onClick={onNavigate}
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 0.25,
                  mb: 1,
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  color: catActive ? municipalPalette.teal : 'var(--color-text-primary)',
                  textDecoration: 'none',
                  '&:hover': { color: municipalPalette.teal },
                }}
              >
                {category.label}
                <ChevronRightIcon sx={{ fontSize: 16, opacity: 0.7 }} />
              </Box>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: useTwoCols ? 'repeat(2, minmax(0, 1fr))' : '1fr',
                  columnGap: 1.5,
                  rowGap: 0.25,
                }}
              >
                {children.map((sub) => {
                  const subActive = isPathActive(pathname, sub.href)
                  return (
                    <Box
                      key={sub.label}
                      component={RouterLink}
                      to={sub.href || '/visitar'}
                      onClick={onNavigate}
                      sx={{
                        px: 1,
                        py: 0.65,
                        mx: -1,
                        borderRadius: '8px',
                        fontSize: '0.86rem',
                        fontWeight: subActive ? 600 : 400,
                        lineHeight: 1.35,
                        color: subActive ? 'var(--color-primary-dark)' : 'var(--color-text-secondary)',
                        backgroundColor: subActive ? 'rgba(58, 171, 181, 0.12)' : 'transparent',
                        textDecoration: 'none',
                        transition: 'background-color 140ms ease, color 140ms ease',
                        '&:hover': {
                          backgroundColor: 'rgba(14, 152, 174, 0.08)',
                          color: 'var(--color-primary-dark)',
                        },
                      }}
                    >
                      {sub.label}
                    </Box>
                  )
                })}
              </Box>
            </Box>
          )
        })}
      </Box>
    </Box>
  )
}

export default function Header() {
  const location = useLocation()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [bannerOpen, setBannerOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [isScrolled, setIsScrolled] = useState(false)

  const headerRef = useRef<HTMLDivElement>(null)
  const closeTimerRef = useRef<number | null>(null)

  const activeSection = dropdownMenuSections.find((s) => s.label === activeDropdown) || null
  const activeRouteSection = dropdownMenuSections.find((s) => isPathActive(location.pathname, s.basePath))?.label || null
  const highlightedSection = activeDropdown ?? activeRouteSection

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }

  const scheduleClose = () => {
    clearCloseTimer()
    closeTimerRef.current = window.setTimeout(() => {
      setActiveDropdown(null)
    }, HOVER_CLOSE_DELAY_MS)
  }

  const openDropdown = (label: string) => {
    clearCloseTimer()
    setActiveDropdown(label)
  }

  const toggleDropdown = (label: string) => {
    clearCloseTimer()
    setActiveDropdown((current) => (current === label ? null : label))
  }

  const closeAll = () => {
    clearCloseTimer()
    setActiveDropdown(null)
  }

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!localStorage.getItem(BANNER_STORAGE_KEY) && location.pathname === '/') {
      setBannerOpen(true)
    }
  }, [location.pathname])

  useEffect(() => {
    setActiveDropdown(null)
    setDrawerOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeAll()
      }
    }
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        closeAll()
      }
    }
    window.addEventListener('keydown', handleEsc)
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      window.removeEventListener('keydown', handleEsc)
      document.removeEventListener('mousedown', handleClickOutside)
      clearCloseTimer()
    }
  }, [])

  const handleBannerClose = () => {
    localStorage.setItem(BANNER_STORAGE_KEY, 'true')
    setBannerOpen(false)
  }

  const solidGlass = isScrolled || Boolean(activeDropdown)

  return (
    <>
      <Box ref={headerRef}>
        <AppBar
          position="fixed"
          elevation={0}
          className="glass"
          sx={{
            zIndex: (theme) => theme.zIndex.drawer + 1,
            height: { xs: 64, sm: 72, md: 96 },
            justifyContent: 'center',
            backgroundColor: solidGlass ? 'rgba(9, 28, 33, 0.78)' : 'rgba(14, 28, 34, 0.42)',
            backdropFilter: solidGlass ? 'blur(16px) saturate(180%)' : 'blur(10px) saturate(150%)',
            WebkitBackdropFilter: solidGlass ? 'blur(16px) saturate(180%)' : 'blur(10px) saturate(150%)',
            borderBottom: solidGlass
              ? '1px solid rgba(255, 255, 255, 0.14)'
              : '1px solid rgba(255, 255, 255, 0.08)',
            boxShadow: solidGlass ? '0 8px 28px rgba(0, 0, 0, 0.18)' : 'none',
            transition:
              'background-color 220ms cubic-bezier(0.23, 1, 0.32, 1), backdrop-filter 220ms cubic-bezier(0.23, 1, 0.32, 1), border-color 220ms ease, box-shadow 220ms ease',
          }}
        >
          <Container
            maxWidth="lg"
            sx={{
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              px: { xs: 2, sm: 3, md: 4 },
            }}
          >
            {/* Logo + botón móvil */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <IconButton
                color="inherit"
                edge="start"
                aria-label="Abrir menú de navegación"
                onClick={() => setDrawerOpen(true)}
                sx={{ display: { md: 'none' }, color: '#FFFFFF' }}
              >
                <MenuIcon />
              </IconButton>
              <Box
                component={RouterLink}
                to="/"
                aria-label="Volver al inicio"
                onClick={closeAll}
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  textDecoration: 'none',
                  '&:focus-visible': { outline: `2px solid ${municipalPalette.turquoise}`, borderRadius: 1 },
                }}
              >
                <Box
                  component="img"
                  src="/logo-muni.svg"
                  alt="Municipalidad de Santa Rosa de Calamuchita"
                  sx={{
                    height: { xs: 32, sm: 38, md: 44 },
                    display: 'block',
                    filter: 'drop-shadow(0 1px 4px rgba(0,0,0,0.25))',
                  }}
                  onError={(e) => {
                    ;(e.target as HTMLImageElement).style.display = 'none'
                  }}
                />
              </Box>
            </Box>

            {/* Navegación desktop de 2 niveles */}
            <Box
              component="nav"
              aria-label="Navegación principal"
              sx={{
                display: { xs: 'none', md: 'flex' },
                flexDirection: 'column',
                alignItems: 'flex-end',
                justifyContent: 'center',
                height: '100%',
                minWidth: 0,
              }}
            >
              {/* Fila superior: accesos directos */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.75,
                  pb: 0.75,
                }}
              >
                {topMenuItems.map((item) => {
                  const active = isPathActive(location.pathname, item.basePath || item.href)
                  return (
                    <Button
                      key={item.label}
                      component={RouterLink}
                      to={item.href || '/'}
                      onClick={closeAll}
                      sx={{
                        textTransform: 'none',
                        fontSize: '0.84rem',
                        fontWeight: active ? 600 : 500,
                        lineHeight: 1.2,
                        px: 1.5,
                        py: 0.55,
                        minWidth: 'auto',
                        borderRadius: '999px',
                        color: active ? '#FFFFFF' : 'rgba(255, 255, 255, 0.86)',
                        backgroundColor: active ? 'rgba(58, 171, 181, 0.28)' : 'transparent',
                        border: active ? '1px solid rgba(58, 171, 181, 0.5)' : '1px solid transparent',
                        transition: 'background-color 160ms ease, color 160ms ease, border-color 160ms ease',
                        '&:hover': {
                          color: '#FFFFFF',
                          backgroundColor: active ? 'rgba(58, 171, 181, 0.36)' : 'rgba(255, 255, 255, 0.12)',
                        },
                      }}
                    >
                      {item.label}
                    </Button>
                  )
                })}
              </Box>

              <Box
                sx={{
                  width: '100%',
                  height: '1px',
                  backgroundColor: 'rgba(255, 255, 255, 0.14)',
                }}
              />

              {/* Fila inferior: secciones con desplegable */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.25,
                  pt: 0.5,
                }}
                onMouseLeave={scheduleClose}
              >
                {dropdownMenuSections.map((section) => {
                  const isOpen = activeDropdown === section.label
                  const isSectionActive = isPathActive(location.pathname, section.basePath)
                  return (
                    <Box
                      key={section.label}
                      onMouseEnter={() => openDropdown(section.label)}
                      sx={{ position: 'relative' }}
                    >
                      <Button
                        type="button"
                        onClick={() => toggleDropdown(section.label)}
                        aria-expanded={isOpen}
                        aria-haspopup="true"
                        endIcon={
                          <ExpandMoreIcon
                            sx={{
                              fontSize: 19,
                              ml: -0.25,
                              transition: 'transform 200ms cubic-bezier(0.23, 1, 0.32, 1)',
                              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                              opacity: isOpen || isSectionActive ? 1 : 0.8,
                            }}
                          />
                        }
                        sx={{
                          textTransform: 'none',
                          fontSize: '0.98rem',
                          fontWeight: 600,
                          lineHeight: 1.2,
                          px: 1.5,
                          py: 0.9,
                          minWidth: 'auto',
                          borderRadius: '8px',
                          color: '#FFFFFF',
                          backgroundColor: isOpen ? 'rgba(255, 255, 255, 0.12)' : 'transparent',
                          transition: 'background-color 160ms ease',
                          '&:hover': {
                            backgroundColor: 'rgba(255, 255, 255, 0.12)',
                          },
                          '& .MuiButton-endIcon': { ml: 0.5 },
                        }}
                      >
                        {section.label}
                      </Button>

                      {highlightedSection === section.label && (
                        <motion.div
                          layoutId="header-active-underline"
                          transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                          style={{
                            position: 'absolute',
                            left: 12,
                            right: 12,
                            bottom: 0,
                            height: 2,
                            borderRadius: 999,
                            backgroundColor: municipalPalette.turquoise,
                          }}
                        />
                      )}
                    </Box>
                  )
                })}
              </Box>
            </Box>
          </Container>

          {/* Mega-menú desplegable (desktop) */}
          <AnimatePresence>
            {activeSection && (
              <Box
                onMouseEnter={clearCloseTimer}
                onMouseLeave={scheduleClose}
                sx={{
                  display: { xs: 'none', md: 'block' },
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  right: 0,
                  pt: 1,
                  pointerEvents: 'none',
                }}
              >
                <Container maxWidth="lg" sx={{ px: { md: 4 }, display: 'flex', justifyContent: 'flex-end' }}>
                  <motion.div
                    key={activeSection.label}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={SPRING_STANDARD}
                    style={{
                      pointerEvents: 'auto',
                      width: activeSection.layout === 'visitar' ? '100%' : 'auto',
                      maxWidth: '100%',
                    }}
                  >
                    <Box
                      sx={{
                        backgroundColor: 'rgba(255, 255, 255, 0.96)',
                        backdropFilter: 'blur(20px) saturate(160%)',
                        WebkitBackdropFilter: 'blur(20px) saturate(160%)',
                        border: '1px solid rgba(6, 40, 39, 0.08)',
                        borderRadius: '14px',
                        boxShadow: '0 20px 44px rgba(6, 40, 39, 0.16)',
                        overflow: 'hidden',
                      }}
                    >
                      <MegaMenuPanel
                        section={activeSection}
                        pathname={location.pathname}
                        onNavigate={closeAll}
                      />
                    </Box>
                  </motion.div>
                </Container>
              </Box>
            )}
          </AnimatePresence>
        </AppBar>
      </Box>

      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} pathname={location.pathname} />

      <Modal
        open={bannerOpen}
        onClose={handleBannerClose}
        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', p: 2 }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        >
          <Box
            sx={{
              position: 'relative',
              bgcolor: 'secondary.main',
              color: 'secondary.contrastText',
              p: 4,
              borderRadius: 2,
              maxWidth: 600,
              width: '100%',
              textAlign: 'center',
              boxShadow: 24,
            }}
          >
            <IconButton
              aria-label="Cerrar promoción"
              onClick={handleBannerClose}
              sx={{ position: 'absolute', top: 8, right: 8, color: 'rgba(255,255,255,0.85)' }}
            >
              <CloseIcon />
            </IconButton>
            <Typography variant="h5" component="h2" sx={{ fontWeight: 700, mb: 1 }}>
              IMAGEN DEL EVENTO PRÓXIMO / ACTUAL PROMOCIÓN
            </Typography>
            <Typography variant="body1" sx={{ opacity: 0.9 }}>
              Descubrí todo lo que Santa Rosa de Calamuchita tiene para ofrecerte. ¡No te lo pierdas!
            </Typography>
          </Box>
        </motion.div>
      </Modal>
    </>
  )
}
