<script>
  import WordCard from '$lib/components/WordCard.svelte';
  
  /** @type {import('./$types').PageData} */
  export let data;

  let newWord = "";

  async function addWord() {
    if (!newWord.trim()) return;

    try {
      const response = await fetch('http://localhost:3000/api/words', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ word: newWord })
      });

      if (response.ok) {
        const addedWord = await response.json();
        data.words = [...data.words, addedWord]; // Trigger reactivity
        newWord = ""; // Clear input
        
        // Optional: Scroll to the new card
        setTimeout(() => {
            const container = document.querySelector('.swipe-container');
            if (container) {
                container.scrollTo({ left: container.scrollWidth, behavior: 'smooth' });
            }
        }, 100);
      } else {
        alert('Failed to add word');
      }
    } catch (error) {
      console.error('Error adding word:', error);
      alert('Error adding word');
    }
  }
</script>

<div class="page-container">
  <header class="header">
    <div class="brand">
      <span class="logo-icon">🍌</span>
      <h1>NanoWord</h1>
    </div>
    <p class="subtitle">Supercharge your vocabulary!</p>
  </header>

  <main class="swipe-container">
    {#if data.words.length > 0}
      {#each data.words as word (word.id)}
        <div class="card-wrapper">
          <WordCard {word} />
        </div>
      {/each}
    {:else}
      <div class="empty-state">
        <p>No words found. Make sure the backend is running!</p>
      </div>
    {/if}
  </main>

  <footer class="input-bar">
    <div class="input-wrapper">
      <input 
        type="text" 
        placeholder="Add a new word..." 
        bind:value={newWord} 
        on:keydown={(e) => e.key === 'Enter' && addWord()}
      />
      <button on:click={addWord} class="add-btn">
        <span class="plus-icon">+</span>
      </button>
    </div>
  </footer>
</div>

<style>
  .page-container {
    height: 100vh;
    width: 100vw;
    background-color: var(--color-bg-dark);
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .header {
    flex: 0 0 auto;
    text-align: center;
    padding: 10px;
    z-index: 10;
    pointer-events: none;
  }

  .brand {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
  }

  .logo-icon {
    font-size: 2rem;
  }

  h1 {
    font-size: 2rem;
    background: linear-gradient(to right, #ffeb3b, #c6ff00);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    text-transform: uppercase;
    letter-spacing: 2px;
  }

  .subtitle {
    font-size: 1rem;
    color: var(--color-text-gray);
    margin-top: 5px;
  }

  .swipe-container {
    flex: 1;
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scroll-behavior: smooth;
    -webkit-overflow-scrolling: touch;
    align-items: center;
    padding: 0 20px;
    gap: 20px;
    -ms-overflow-style: none; /* IE an Edge */
    scrollbar-width: none; /* Firefox */
  }

  .swipe-container::-webkit-scrollbar {
    display: none;
  }

  .card-wrapper {
    flex: 0 0 100%;
    scroll-snap-align: center;
    display: flex;
    justify-content: center;
    perspective: 1000px;
  }

  .empty-state {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-text-gray);
  }

  /* Input Footer Styles */
  .input-bar {
    flex: 0 0 auto;
    padding: 20px;
    background: rgba(30, 30, 36, 0.95);
    backdrop-filter: blur(10px);
    border-top: 1px solid rgba(255,255,255,0.1);
    z-index: 20;
    pointer-events: auto;
  }

  .input-wrapper {
    display: flex;
    gap: 10px;
    max-width: 500px;
    margin: 0 auto;
  }

  input {
    flex: 1;
    padding: 15px 20px;
    border-radius: 50px;
    border: none;
    background: rgba(255, 255, 255, 0.1);
    color: var(--color-text-white);
    font-size: 1rem;
    font-family: var(--font-body);
    outline: none;
    transition: all 0.3s ease;
  }

  input:focus {
    background: rgba(255, 255, 255, 0.15);
    box-shadow: 0 0 0 2px var(--color-primary);
  }

  .add-btn {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: var(--color-primary);
    color: var(--color-bg-dark);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
  }

  .plus-icon {
    font-size: 1.5rem;
    font-weight: 700;
  }

  .add-btn:hover {
    transform: scale(1.1);
    box-shadow: 0 0 15px rgba(255, 235, 59, 0.4);
  }
  
  .add-btn:active {
    transform: scale(0.9);
  }

  @keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-5px); }
  }
</style>
