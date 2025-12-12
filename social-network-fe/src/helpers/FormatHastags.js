export default function formatHashtags(text) {
  return text.replace(/(#\w+)/g, `<span class="font-bold text-blue-600">$1</span>`);
}