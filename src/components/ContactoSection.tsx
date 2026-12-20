import { useMemo, useState } from 'react'
import {
  Alert,
  Box,
  Button,
  Chip,
  Divider,
  IconButton,
  Link,
  MenuItem,
  Modal,
  Snackbar,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined'
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined'
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined'
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined'
import ContentCopyOutlinedIcon from '@mui/icons-material/ContentCopyOutlined'
import CheckIcon from '@mui/icons-material/Check'
import OpenInNewOutlinedIcon from '@mui/icons-material/OpenInNewOutlined'
import HelpOutlineOutlinedIcon from '@mui/icons-material/HelpOutlineOutlined'
import LocalPhoneOutlinedIcon from '@mui/icons-material/LocalPhoneOutlined'
import DirectionsOutlinedIcon from '@mui/icons-material/DirectionsOutlined'
import CloseIcon from '@mui/icons-material/Close'
import ZoomInOutlinedIcon from '@mui/icons-material/ZoomInOutlined'
import { motion } from 'framer-motion'
import { Link as RouterLink } from 'react-router-dom'
import { contactInfo } from '../data/infoData'
import { SPRING_STANDARD } from '../config/animations'
import { municipalPalette } from '../config/theme'

interface ContactoSectionProps {
  intro: string
  image: string
  title: string
}

interface FormValues {
  name: string
  email: string
  phone: string
  reason: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

const INQUIRY_REASONS = [
  'Consulta turística',
  'Alojamiento y gastronomía',
  'Eventos y agenda cultural',
  'Fiscalización y denuncias',
  'Sugerencias',
] as const

const QUICK_LINKS = [
  {
    label: 'Preguntas frecuentes',
    description: 'Horarios, clima, bancos y transporte local',
    to: '/informacion/faq',
    icon: HelpOutlineOutlinedIcon,
  },
  {
    label: 'Teléfonos útiles',
    description: 'Emergencias, salud, turismo y servicios',
    to: '/informacion/telefonos',
    icon: LocalPhoneOutlinedIcon,
  },
  {
    label: 'Cómo llegar',
    description: 'Rutas, colectivos, aeropuertos y distancias',
    to: '/informacion/como-llegar',
    icon: DirectionsOutlinedIcon,
  },
] as const

const INITIAL_FORM: FormValues = {
  name: '',
  email: '',
  phone: '',
  reason: INQUIRY_REASONS[0],
  message: '',
}

const WHATSAPP_GREEN = '#1D8A4E'
const WHATSAPP_GREEN_HOVER = '#166E3E'

function getCordobaOfficeStatus() {
  const now = new Date()
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Argentina/Cordoba',
    month: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  }).formatToParts(now)

  const month = Number(parts.find((p) => p.type === 'month')?.value ?? 1)
  const rawHour = Number(parts.find((p) => p.type === 'hour')?.value ?? 0)
  const hour = rawHour === 24 ? 0 : rawHour
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0)

  // Temporada alta estimada: verano (diciembre-febrero) y receso de invierno (julio).
  const isHighSeason = month === 12 || month === 1 || month === 2 || month === 7
  const activeSchedule = isHighSeason ? contactInfo.schedules[0] : contactInfo.schedules[1]
  const currentMinutes = hour * 60 + minute
  const isOpen = currentMinutes >= activeSchedule.openHour * 60 && currentMinutes < activeSchedule.closeHour * 60

  return {
    isOpen,
    label: isOpen ? 'Abierto ahora' : 'Cerrado ahora',
    activeSeason: activeSchedule.season,
    activeDetail: activeSchedule.detail,
  }
}

function buildInquiryText(values: FormValues) {
  const lines = [
    `Hola Secretaría de Turismo de Santa Rosa de Calamuchita,`,
    '',
    `Motivo: ${values.reason}`,
    `Nombre: ${values.name.trim()}`,
    `Correo: ${values.email.trim()}`,
  ]
  if (values.phone.trim()) {
    lines.push(`Teléfono: ${values.phone.trim()}`)
  }
  lines.push('', 'Consulta:', values.message.trim())
  return lines.join('\n')
}

export default function ContactoSection({ intro, image, title }: ContactoSectionProps) {
  const officeStatus = useMemo(() => getCordobaOfficeStatus(), [])

  const [form, setForm] = useState<FormValues>(INITIAL_FORM)
  const [errors, setErrors] = useState<FormErrors>({})
  const [preparedLinks, setPreparedLinks] = useState<{ mailto: string; whatsapp: string } | null>(null)
  const [copiedKey, setCopiedKey] = useState<string | null>(null)
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({
    open: false,
    message: '',
    severity: 'success',
  })
  const [photoModalOpen, setPhotoModalOpen] = useState(false)

  const defaultWhatsAppHref = `https://wa.me/${contactInfo.whatsappNumber}?text=${encodeURIComponent(
    'Hola, quiero hacer una consulta turística sobre Santa Rosa de Calamuchita.'
  )}`

  const handleCopy = async (value: string, label: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedKey(key)
      setSnackbar({ open: true, message: `${label} copiado`, severity: 'success' })
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current))
      }, 2000)
    } catch {
      setSnackbar({
        open: true,
        message: `No se pudo copiar. Podés seleccionarlo manualmente: ${value}`,
        severity: 'error',
      })
    }
  }

  const handleFieldChange = (field: keyof FormValues) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
    if (preparedLinks) {
      setPreparedLinks(null)
    }
  }

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (form.name.trim().length < 2) {
      next.name = 'Ingresá tu nombre y apellido.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Ingresá un correo electrónico válido.'
    }
    if (!form.reason) {
      next.reason = 'Elegí un motivo de consulta.'
    }
    if (form.message.trim().length < 10) {
      next.message = 'Contanos tu consulta con al menos 10 caracteres.'
    }
    return next
  }

  const buildLinksFromForm = () => {
    const body = buildInquiryText(form)
    const subject = `[${form.reason}] Consulta de ${form.name.trim()}`
    return {
      mailto: `mailto:${contactInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
      whatsapp: `https://wa.me/${contactInfo.whatsappNumber}?text=${encodeURIComponent(body)}`,
    }
  }

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    const links = buildLinksFromForm()
    setPreparedLinks(links)
    window.location.href = links.mailto
  }

  const handleWhatsAppSubmit = () => {
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    const links = buildLinksFromForm()
    setPreparedLinks(links)
    window.open(links.whatsapp, '_blank', 'noopener,noreferrer')
  }

  const handleReset = () => {
    setForm(INITIAL_FORM)
    setErrors({})
    setPreparedLinks(null)
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={SPRING_STANDARD}>
      <Box sx={{ pb: { xs: 6, md: 9 } }}>
        <Box sx={{ maxWidth: 680, mb: { xs: 4, md: 5 } }}>
          <Typography
            variant="h5"
            component="h2"
            sx={{
              fontWeight: 700,
              color: 'var(--color-text-primary)',
              letterSpacing: '-0.015em',
              mb: 1,
            }}
          >
            {contactInfo.officeName}
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
            {intro}
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '5fr 7fr' },
            gap: { xs: 4, md: 6 },
            alignItems: 'start',
          }}
        >
          {/* Columna izquierda: canales directos sin fragmentación en tarjetas */}
          <Box>
            <Button
              component="a"
              href={defaultWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              variant="contained"
              size="large"
              fullWidth
              startIcon={<WhatsAppIcon />}
              sx={{
                justifyContent: 'flex-start',
                px: 2.5,
                py: 1.75,
                borderRadius: 'var(--border-radius-md)',
                backgroundColor: WHATSAPP_GREEN,
                color: '#FFFFFF',
                boxShadow: 'var(--shadow-sm)',
                '&:hover': {
                  backgroundColor: WHATSAPP_GREEN_HOVER,
                  boxShadow: 'var(--shadow-md)',
                },
              }}
            >
              <Box sx={{ textAlign: 'left', lineHeight: 1.25 }}>
                <Typography component="span" sx={{ display: 'block', fontWeight: 700, fontSize: '0.98rem' }}>
                  Escribir por WhatsApp
                </Typography>
                <Typography component="span" sx={{ display: 'block', fontSize: '0.82rem', opacity: 0.92, fontWeight: 400 }}>
                  {contactInfo.whatsapp} (atención turística directa)
                </Typography>
              </Box>
            </Button>

            <Box sx={{ mt: 3 }}>
              {/* Teléfonos */}
              <Box sx={{ py: 2.25, display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                <PhoneOutlinedIcon sx={{ color: municipalPalette.teal, mt: 0.25, fontSize: 22 }} />
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5, fontWeight: 500 }}>
                    Teléfonos fijos
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: 1.5, rowGap: 0.5 }}>
                    {contactInfo.phones.map((item, idx) => (
                      <Box key={item.href} sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.5 }}>
                        <Link
                          href={item.href}
                          underline="hover"
                          sx={{ color: 'var(--color-text-primary)', fontWeight: 600, fontSize: '1rem' }}
                        >
                          {item.label}
                        </Link>
                        {idx < contactInfo.phones.length - 1 && (
                          <Typography component="span" color="text.disabled" aria-hidden>
                            /
                          </Typography>
                        )}
                      </Box>
                    ))}
                  </Box>
                </Box>
                <Tooltip title={copiedKey === 'phone' ? 'Copiado' : 'Copiar número'}>
                  <IconButton
                    size="small"
                    aria-label="Copiar teléfono"
                    onClick={() => handleCopy(contactInfo.phone, 'Teléfono', 'phone')}
                    sx={{ color: copiedKey === 'phone' ? municipalPalette.success : 'text.secondary' }}
                  >
                    {copiedKey === 'phone' ? <CheckIcon fontSize="small" /> : <ContentCopyOutlinedIcon fontSize="small" />}
                  </IconButton>
                </Tooltip>
              </Box>

              <Divider sx={{ borderColor: 'var(--color-border)' }} />

              {/* Correo */}
              <Box sx={{ py: 2.25, display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                <EmailOutlinedIcon sx={{ color: municipalPalette.teal, mt: 0.25, fontSize: 22 }} />
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5, fontWeight: 500 }}>
                    Correo electrónico
                  </Typography>
                  <Link
                    href={`mailto:${contactInfo.email}`}
                    underline="hover"
                    sx={{
                      color: 'var(--color-text-primary)',
                      fontWeight: 600,
                      fontSize: '0.98rem',
                      wordBreak: 'break-word',
                    }}
                  >
                    {contactInfo.email}
                  </Link>
                </Box>
                <Tooltip title={copiedKey === 'email' ? 'Copiado' : 'Copiar correo'}>
                  <IconButton
                    size="small"
                    aria-label="Copiar correo electrónico"
                    onClick={() => handleCopy(contactInfo.email, 'Correo electrónico', 'email')}
                    sx={{ color: copiedKey === 'email' ? municipalPalette.success : 'text.secondary' }}
                  >
                    {copiedKey === 'email' ? <CheckIcon fontSize="small" /> : <ContentCopyOutlinedIcon fontSize="small" />}
                  </IconButton>
                </Tooltip>
              </Box>

              <Divider sx={{ borderColor: 'var(--color-border)' }} />

              {/* Dirección */}
              <Box sx={{ py: 2.25, display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                <LocationOnOutlinedIcon sx={{ color: municipalPalette.teal, mt: 0.25, fontSize: 22 }} />
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5, fontWeight: 500 }}>
                    Dirección
                  </Typography>
                  <Typography variant="body1" sx={{ color: 'var(--color-text-primary)', fontWeight: 600, lineHeight: 1.45 }}>
                    {contactInfo.address}
                  </Typography>
                  <Link
                    href={contactInfo.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    underline="hover"
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 0.5,
                      mt: 0.75,
                      fontSize: '0.88rem',
                      fontWeight: 600,
                      color: 'var(--color-primary-dark)',
                    }}
                  >
                    Abrir en Google Maps
                    <OpenInNewOutlinedIcon sx={{ fontSize: 15 }} />
                  </Link>
                </Box>
              </Box>

              <Divider sx={{ borderColor: 'var(--color-border)' }} />

              {/* Horarios con estado en vivo */}
              <Box sx={{ py: 2.25, display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                <AccessTimeOutlinedIcon sx={{ color: municipalPalette.teal, mt: 0.25, fontSize: 22 }} />
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1, mb: 1 }}>
                    <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                      Horarios de atención
                    </Typography>
                    <Chip
                      size="small"
                      label={officeStatus.label}
                      sx={{
                        height: 22,
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        backgroundColor: officeStatus.isOpen ? 'rgba(76, 175, 80, 0.14)' : 'rgba(229, 57, 53, 0.12)',
                        color: officeStatus.isOpen ? '#256029' : '#9B1C1C',
                        borderRadius: '999px',
                        '& .MuiChip-label': { px: 1.25 },
                      }}
                    />
                  </Box>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
                    {contactInfo.schedules.map((item) => {
                      const isActive = item.season === officeStatus.activeSeason
                      return (
                        <Box key={item.season} sx={{ display: 'flex', flexDirection: 'column' }}>
                          <Typography
                            variant="body2"
                            sx={{
                              color: 'var(--color-text-primary)',
                              fontWeight: isActive ? 700 : 500,
                            }}
                          >
                            {item.season}: {item.detail}
                            {isActive && (
                              <Typography
                                component="span"
                                variant="caption"
                                sx={{ ml: 0.75, color: 'var(--color-primary-dark)', fontWeight: 600 }}
                              >
                                (vigente)
                              </Typography>
                            )}
                          </Typography>
                        </Box>
                      )
                    })}
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>

          {/* Columna derecha: formulario de consulta */}
          <Box
            component="form"
            noValidate
            onSubmit={handleEmailSubmit}
            sx={{
              backgroundColor: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--border-radius-lg)',
              boxShadow: 'var(--shadow-sm)',
              p: { xs: 2.5, sm: 3.5, md: 4 },
            }}
          >
            <Typography
              variant="h6"
              component="h3"
              sx={{ fontWeight: 700, color: 'var(--color-text-primary)', mb: 0.5 }}
            >
              Envianos tu consulta
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Completá el formulario y elegí enviarlo por correo electrónico o abrirlo listo en WhatsApp.
            </Typography>

            {preparedLinks && (
              <Alert
                severity="success"
                sx={{ mb: 3, borderRadius: 'var(--border-radius-sm)' }}
                action={
                  <Button color="inherit" size="small" onClick={handleReset}>
                    Nueva consulta
                  </Button>
                }
              >
                Tu consulta ya está lista. Si no se abrió tu aplicación, podés usar{' '}
                <Link href={preparedLinks.mailto} underline="always" sx={{ fontWeight: 600, color: 'inherit' }}>
                  correo electrónico
                </Link>{' '}
                o{' '}
                <Link
                  href={preparedLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  underline="always"
                  sx={{ fontWeight: 600, color: 'inherit' }}
                >
                  WhatsApp
                </Link>
                .
              </Alert>
            )}

            <Box sx={{ display: 'grid', gap: 2.25, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
              <TextField
                label="Nombre y apellido"
                required
                value={form.name}
                onChange={handleFieldChange('name')}
                error={Boolean(errors.name)}
                helperText={errors.name}
                autoComplete="name"
                fullWidth
              />
              <TextField
                label="Teléfono (opcional)"
                value={form.phone}
                onChange={handleFieldChange('phone')}
                autoComplete="tel"
                fullWidth
              />
              <TextField
                label="Correo electrónico"
                type="email"
                required
                value={form.email}
                onChange={handleFieldChange('email')}
                error={Boolean(errors.email)}
                helperText={errors.email}
                autoComplete="email"
                fullWidth
                sx={{ gridColumn: { sm: '1 / -1' } }}
              />
              <TextField
                select
                label="Motivo"
                required
                value={form.reason}
                onChange={handleFieldChange('reason')}
                error={Boolean(errors.reason)}
                helperText={errors.reason}
                fullWidth
                sx={{ gridColumn: { sm: '1 / -1' } }}
              >
                {INQUIRY_REASONS.map((reason) => (
                  <MenuItem key={reason} value={reason}>
                    {reason}
                  </MenuItem>
                ))}
              </TextField>
              <TextField
                label="Tu consulta"
                required
                multiline
                minRows={4}
                value={form.message}
                onChange={handleFieldChange('message')}
                error={Boolean(errors.message)}
                helperText={errors.message}
                placeholder="Contanos cuándo viajás o qué información necesitás."
                fullWidth
                sx={{ gridColumn: { sm: '1 / -1' } }}
              />
            </Box>

            <Box
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 1.5,
                mt: 3,
                alignItems: 'center',
              }}
            >
              <Button
                type="submit"
                variant="contained"
                startIcon={<EmailOutlinedIcon />}
                sx={{
                  backgroundColor: municipalPalette.teal,
                  color: '#FFFFFF',
                  '&:hover': { backgroundColor: 'var(--color-primary-dark)' },
                }}
              >
                Enviar por correo
              </Button>
              <Button
                type="button"
                variant="outlined"
                startIcon={<WhatsAppIcon />}
                onClick={handleWhatsAppSubmit}
                sx={{
                  borderColor: WHATSAPP_GREEN,
                  color: WHATSAPP_GREEN,
                  '&:hover': {
                    borderColor: WHATSAPP_GREEN_HOVER,
                    backgroundColor: 'rgba(29, 138, 78, 0.06)',
                  },
                }}
              >
                Enviar por WhatsApp
              </Button>
            </Box>
          </Box>
        </Box>

        {/* Mapa y foto de la oficina */}
        <Box
          sx={{
            mt: { xs: 5, md: 7 },
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '7fr 5fr' },
            gap: { xs: 3, md: 4 },
            alignItems: 'stretch',
          }}
        >
          <Box
            sx={{
              borderRadius: 'var(--border-radius-lg)',
              overflow: 'hidden',
              border: '1px solid var(--color-border)',
              backgroundColor: 'var(--color-surface)',
              minHeight: { xs: 280, md: 340 },
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Box
              component="iframe"
              title="Ubicación de la Secretaría de Turismo de Santa Rosa de Calamuchita"
              src={contactInfo.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              sx={{
                border: 0,
                width: '100%',
                flex: 1,
                minHeight: { xs: 260, md: 300 },
                display: 'block',
              }}
            />
            <Box
              sx={{
                px: 2.5,
                py: 1.5,
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 1,
                borderTop: '1px solid var(--color-border)',
              }}
            >
              <Typography variant="body2" color="text.secondary">
                {contactInfo.address}
              </Typography>
              <Link
                href={contactInfo.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                underline="hover"
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 0.5,
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: 'var(--color-primary-dark)',
                }}
              >
                Ver indicaciones
                <OpenInNewOutlinedIcon sx={{ fontSize: 14 }} />
              </Link>
            </Box>
          </Box>

          <Box
            component="button"
            type="button"
            onClick={() => setPhotoModalOpen(true)}
            aria-label={`Ampliar imagen de ${title}`}
            sx={{
              position: 'relative',
              p: 0,
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--border-radius-lg)',
              overflow: 'hidden',
              cursor: 'pointer',
              backgroundColor: 'var(--color-surface-alt)',
              minHeight: { xs: 220, md: 340 },
              display: 'block',
              width: '100%',
              textAlign: 'left',
              '&:hover .office-zoom-badge': {
                opacity: 1,
              },
              '&:focus-visible': {
                outline: `2px solid ${municipalPalette.teal}`,
                outlineOffset: 2,
              },
            }}
          >
            <Box
              component="img"
              src={image}
              alt={title}
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(6,40,39,0) 55%, rgba(6,40,39,0.68) 100%)',
                pointerEvents: 'none',
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 0,
                p: 2.25,
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: 1.5,
                color: '#FFFFFF',
              }}
            >
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, lineHeight: 1.3 }}>
                  Oficina de Información Turística
                </Typography>
                <Typography variant="caption" sx={{ opacity: 0.9 }}>
                  Atención presencial todos los días
                </Typography>
              </Box>
              <Box
                className="office-zoom-badge"
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  backdropFilter: 'blur(4px)',
                  opacity: { xs: 1, md: 0.85 },
                  transition: 'opacity 160ms cubic-bezier(0.23, 1, 0.32, 1)',
                  flexShrink: 0,
                }}
              >
                <ZoomInOutlinedIcon sx={{ fontSize: 18, color: '#FFFFFF' }} />
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Accesos rápidos */}
        <Box sx={{ mt: { xs: 5, md: 7 }, pt: { xs: 3, md: 4 }, borderTop: '1px solid var(--color-border)' }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'var(--color-text-primary)', mb: 2 }}>
            Información relacionada
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gap: { xs: 2, md: 3 },
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
            }}
          >
            {QUICK_LINKS.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.to}
                  component={RouterLink}
                  to={item.to}
                  underline="none"
                  sx={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 1.5,
                    p: 2,
                    borderRadius: 'var(--border-radius-md)',
                    border: '1px solid transparent',
                    transition: 'border-color 160ms cubic-bezier(0.23, 1, 0.32, 1), background-color 160ms cubic-bezier(0.23, 1, 0.32, 1)',
                    '&:hover': {
                      borderColor: 'var(--color-border)',
                      backgroundColor: 'var(--color-surface)',
                    },
                  }}
                >
                  <Icon sx={{ color: municipalPalette.teal, fontSize: 22, mt: 0.25 }} />
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>
                      {item.label}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.85rem', lineHeight: 1.45 }}>
                      {item.description}
                    </Typography>
                  </Box>
                </Link>
              )
            })}
          </Box>
        </Box>
      </Box>

      <Modal
        open={photoModalOpen}
        onClose={() => setPhotoModalOpen(false)}
        closeAfterTransition
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 2,
          backgroundColor: 'rgba(0, 0, 0, 0.9)',
        }}
      >
        <Box sx={{ position: 'relative', maxWidth: '95vw', maxHeight: '95vh', outline: 'none' }}>
          <Box
            component="img"
            src={image}
            alt={title}
            sx={{
              width: 'auto',
              height: 'auto',
              maxWidth: '90vw',
              maxHeight: '88vh',
              objectFit: 'contain',
              borderRadius: 1,
              display: 'block',
            }}
          />
          <IconButton
            aria-label="Cerrar imagen"
            onClick={() => setPhotoModalOpen(false)}
            sx={{ position: 'absolute', top: -44, right: 0, color: '#FFFFFF' }}
          >
            <CloseIcon />
          </IconButton>
        </Box>
      </Modal>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={2600}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
          severity={snackbar.severity}
          variant="filled"
          sx={{ borderRadius: 'var(--border-radius-sm)' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </motion.div>
  )
}
