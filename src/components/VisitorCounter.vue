<template>
  <p v-if="count !== null" class="visitor-counter">
    {{ count.toLocaleString('fr-FR') }} visite{{ count > 1 ? 's' : '' }}
  </p>
</template>

<script>
export default {
  name: 'VisitorCounter',
  data() {
    return {
      count: null
    };
  },
  async mounted() {
    // Compteur décoratif : s'il n'est pas disponible (développement local,
    // incident réseau), on n'affiche rien plutôt qu'un chiffre faux.
    try {
      const res = await fetch('/api/visitors', { headers: { accept: 'application/json' } });

      if (!res.ok) {
        return;
      }

      const data = await res.json();
      const value = Number(data.count);

      if (Number.isFinite(value) && value > 0) {
        this.count = value;
      }
    } catch {
      // silencieux : compteur masqué
    }
  }
};
</script>
