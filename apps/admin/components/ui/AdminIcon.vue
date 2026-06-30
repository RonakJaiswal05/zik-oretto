<template>
  <component :is="iconMap[name]" :size="size" />
</template>

<script setup lang="ts">
import {
  Home01Icon,
  Shirt01Icon,
  Sofa01Icon,
  Tag01Icon,
  Image01Icon,
  Settings01Icon,
  Logout01Icon,
  Menu01Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
  ArrowDown01Icon,
  PlusSignIcon,
  PencilEdit01Icon,
  Delete01Icon,
  EyeIcon,
  Search01Icon,
  Cancel01Icon,
  Tick01Icon,
  Upload01Icon,
  GridIcon,
  ListViewIcon,
  FilterIcon,
  UserAccountIcon,
  PackageIcon,
  ImageUploadIcon,
  DragDropVerticalIcon,
  Loading01Icon,
  ArrowUpRight01Icon,
  Copy01Icon,
  Alert01Icon,
  InformationCircleIcon,
  Layers01Icon,
  Link01Icon,
  Video01Icon,
  Compass01Icon,
} from 'hugeicons-vue'

export type IconName =
  | 'home' | 'shirt' | 'sofa' | 'tag' | 'image' | 'settings'
  | 'logout' | 'menu' | 'chevron-left' | 'chevron-right' | 'chevron-down'
  | 'plus' | 'edit' | 'trash' | 'eye' | 'search' | 'x' | 'check'
  | 'upload' | 'grid' | 'list' | 'filter' | 'user' | 'package'
  | 'arrow-right' | 'image-upload' | 'drag' | 'spinner' | 'external'
  | 'copy' | 'alert' | 'info' | 'layers' | 'link' | 'video' | 'experience'

withDefaults(defineProps<{ name: IconName; size?: number }>(), { size: 20 })

const iconMap: Record<IconName, unknown> = {
  'home':          Home01Icon,
  'shirt':         Shirt01Icon,
  'sofa':          Sofa01Icon,
  'tag':           Tag01Icon,
  'image':         Image01Icon,
  'settings':      Settings01Icon,
  'logout':        Logout01Icon,
  'menu':          Menu01Icon,
  'chevron-left':  ArrowLeft01Icon,
  'chevron-right': ArrowRight01Icon,
  'chevron-down':  ArrowDown01Icon,
  'plus':          PlusSignIcon,
  'edit':          PencilEdit01Icon,
  'trash':         Delete01Icon,
  'eye':           EyeIcon,
  'search':        Search01Icon,
  'x':             Cancel01Icon,
  'check':         Tick01Icon,
  'upload':        Upload01Icon,
  'grid':          GridIcon,
  'list':          ListViewIcon,
  'filter':        FilterIcon,
  'user':          UserAccountIcon,
  'package':       PackageIcon,
  'arrow-right':   ArrowRight01Icon,
  'image-upload':  ImageUploadIcon,
  'drag':          DragDropVerticalIcon,
  'spinner':       Loading01Icon,
  'external':      ArrowUpRight01Icon,
  'copy':          Copy01Icon,
  'alert':         Alert01Icon,
  'info':          InformationCircleIcon,
  'layers':        Layers01Icon,
  'link':          Link01Icon,
  'video':         Video01Icon,
  'experience':    Compass01Icon,
}
</script>
