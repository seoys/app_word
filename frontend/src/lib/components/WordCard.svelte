<script>
  /** @type {{ word: any }} */
  export let word;
</script>

<div class="card">
  <div class="image-container">
    <img src={word.imageUrl} alt={word.word} />
    <div class="overlay"></div>
  </div>
  <div class="content">
    <h2 class="word-title">{word.word}</h2>
    <div class="meta">
      <span class="pos">{word.partOfSpeech}</span>
      <span class="korean-word">{word.korean}</span>
    </div>
    <div class="definition">
      <p class="english">{word.englishDefinition}</p>
      <p class="korean">{word.koreanDefinition}</p>
    </div>
  </div>
</div>

<style>
  .card {
    background-color: var(--color-card-bg);
    border-radius: 24px;
    overflow: hidden;
    position: relative;
    width: 90%;
    max-width: 360px;
    height: 65vh;
    max-height: 600px;
    box-shadow: var(--shadow-card);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    display: flex;
    flex-direction: column;
    /* scroll-snap-align removed here as it's on the wrapper now */
  }

  .card:hover {
    transform: translateY(-10px) scale(1.02);
    box-shadow: var(--shadow-card), var(--shadow-glow);
  }

  .image-container {
    width: 100%;
    height: 60%;
    position: relative;
    overflow: hidden;
  }

  .image-container img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }

  .card:hover .image-container img {
    transform: scale(1.1);
  }

  .overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 50%;
    background: linear-gradient(to top, rgba(30, 30, 36, 1), transparent);
  }

  .content {
    padding: 20px;
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    position: relative;
    z-index: 2;
    background: var(--color-card-bg);
    margin-top: -30px; /* Overlap with image */
    border-radius: 24px 24px 0 0;
  }

  .word-title {
    font-size: 2rem;
    font-weight: 700;
    color: var(--color-text-white);
    margin-bottom: 8px;
    text-shadow: 0 2px 4px rgba(0,0,0,0.5);
  }

  .meta {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 12px;
  }

  .pos {
    background-color: rgba(255, 235, 59, 0.2);
    color: var(--color-primary);
    padding: 4px 8px;
    border-radius: 8px;
    font-size: 0.8rem;
    font-weight: 700;
    text-transform: uppercase;
  }

  .korean-word {
    color: var(--color-text-gray);
    font-size: 1rem;
    font-weight: 600;
  }

  .definition {
    font-size: 0.95rem;
    line-height: 1.5;
  }

  .english {
    color: var(--color-text-white);
    font-weight: 600;
    margin-bottom: 4px;
  }

  .korean {
    color: var(--color-text-gray);
    font-size: 0.85rem;
  }
</style>
