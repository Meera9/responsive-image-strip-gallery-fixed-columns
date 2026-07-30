import {
  defineComponent,
  h,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
  type PropType,
} from 'vue';
import {
  ImageStripGallery,
  type GalleryImage,
  type GalleryColumns,
  type ImageStripGalleryOptions,
} from '../core/ImageStripGallery';

export const ResponsiveImageStripGallery = defineComponent({
  name: 'ResponsiveImageStripGallery',
  props: {
    images: {
      type: Array as PropType<GalleryImage[]>,
      required: true,
    },
    gap: Number,
    sideGap: Number,
    rowHeight: Number,
    breakpoint: Number,
    columns: Object as PropType<GalleryColumns>,
    animate: {
      type: Boolean,
      default: undefined,
    },
    animationDelay: Number,
    rowRevealDelay: Number,
    className: String,
  },
  emits: {
    imageClick: (_image: GalleryImage, _index: number) => true,
  },
  setup(props, { emit, attrs }) {
    const root = ref<HTMLElement | null>(null);
    let gallery: ImageStripGallery | null = null;

    const buildOptions = (): ImageStripGalleryOptions => ({
      images: props.images,
      gap: props.gap,
      sideGap: props.sideGap,
      rowHeight: props.rowHeight,
      breakpoint: props.breakpoint,
      columns: props.columns,
      animate: props.animate,
      animationDelay: props.animationDelay,
      rowRevealDelay: props.rowRevealDelay,
      className: props.className,
      onImageClick: (image, index) => emit('imageClick', image, index),
    });

    onMounted(() => {
      if (!root.value || !props.images?.length) return;
      gallery = new ImageStripGallery(root.value, buildOptions());
    });

    watch(
      () => [
        props.images,
        props.gap,
        props.sideGap,
        props.rowHeight,
        props.breakpoint,
        props.columns,
        props.animate,
        props.animationDelay,
        props.rowRevealDelay,
        props.className,
      ],
      () => {
        if (!root.value || !props.images?.length) return;
        if (!gallery) {
          gallery = new ImageStripGallery(root.value, buildOptions());
        } else {
          gallery.update(buildOptions());
        }
      },
      { deep: true },
    );

    onBeforeUnmount(() => {
      gallery?.destroy();
      gallery = null;
    });

    return () =>
      h('div', {
        ref: root,
        class: attrs.class,
        style: attrs.style,
        'data-risg-vue': '',
      });
  },
});

export default ResponsiveImageStripGallery;
