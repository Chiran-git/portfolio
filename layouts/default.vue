<template>
  <div class="flex min-h-screen flex-col bg-paper text-ink transition-colors duration-300">
    <ScrollProgress />
    <Navbar />
    <main class="flex-grow">
      <slot />
    </main>
    <Footer />
  </div>
</template>
