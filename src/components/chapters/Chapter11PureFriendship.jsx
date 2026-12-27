import { FRIENDSHIP_INGREDIENTS } from '../../data/chapters';
import { ChapterNav } from '../ChapterNav';

export function Chapter11PureFriendship({ onGoChapter }) {
  return (
    <section
      id="chapter-11"
      className="chapter-section chapter-friendship"
      data-chapter="11"
      aria-labelledby="ch11-heading"
    >
      <div className="chapter-container max-w-4xl mx-auto px-4 py-8 sm:py-12">
        <div className="text-center mb-6">
          <h2 id="ch11-heading" className="font-display text-2xl sm:text-4xl font-bold text-ink">
            A Friendship I Truly Value 💛
          </h2>
        </div>

        {/* Friendship Ingredients Grid */}
        <div className="mb-8">
          <h3 className="font-hand text-2xl sm:text-3xl text-purpleaccent font-semibold text-center mb-4">
            What Makes Our Friendship Special
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {FRIENDSHIP_INGREDIENTS.map((item) => (
              <div key={item.label} className="ingredient-tile">
                <span className="ingredient-emoji" aria-hidden="true">{item.emoji}</span>
                <span className="font-medium text-sm sm:text-base text-ink">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <article className="paper-card space-y-4 text-ink mb-6">
          <p className="font-hand text-2xl sm:text-3xl text-purpleaccent font-semibold">Putta Kanda,</p>
          <p>For me, our friendship is something genuinely special.</p>
          <p>It's not just about talking every day, exchanging messages or spending time together.</p>
          <p>
            It's about the comfort of being ourselves, sharing our feelings, laughing over silly things, teasing each other and knowing that someone genuinely cares.
          </p>
          <p>
            I enjoy our funny conversations, our playful flirting, our little arguments and the way we can make each other laugh.
          </p>
          <p>
            But beyond all those things, what I appreciate most is your genuine care and understanding.
          </p>
          <p>When I was feeling low, you noticed.</p>
          <p>When I was overthinking, you comforted me.</p>
          <p>When I stopped being myself, you reminded me of the person I used to be.</p>
          <p>That's what makes our friendship so beautiful to me.</p>
          <p>
            I don't want our friendship to become complicated because of unnecessary expectations, misunderstandings or frustration.
          </p>
          <p>I want it to remain pure, comfortable, cheerful and filled with mutual care and respect.</p>
          <p>
            I want you to feel free to share your happiness, sadness, problems, funny stories and even the silliest things with me.
          </p>
          <p>Just as you told me, “You have me,” I want you to remember that you have me too.</p>
          <p>
            Whenever you need a friend to listen, support you, comfort you or simply make you laugh, I want to be that friend.
          </p>
          <p>I'm genuinely grateful that our paths crossed.</p>
          <p>
            From that Mysuru trip to our Instagram conversations and all the beautiful moments that followed, I'm happy that I got to know you, Shambhavi.
          </p>
          <p className="font-medium">Thank you for being my Putta Kanda and such a wonderful friend. 🫂</p>
        </article>

        <div className="special-you-have-me-card text-center my-6">
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-2">You Have Me, Too. 🫂</h3>
          <p className="text-sm sm:text-base text-inksoft max-w-xl mx-auto">
            Not because we have to talk every day, but because genuine friendship means caring for each other, even when we are apart.
          </p>
        </div>

        <blockquote className="highlight-quote my-6">
          “Among all our funny talks, playful flirting and silly jokes, the most beautiful thing we share is our pure friendship.”
        </blockquote>

        <ChapterNav currentChapter={11} nextLabel="One Last Thing, Putta Kanda..." onGoChapter={onGoChapter} />
      </div>
    </section>
  );
}
