"""Test the readings passed to the French voice without loading a model."""
import unittest

from scripts.french_reading import french_reading


def render(text, source):
    return "".join(french_reading(text, list(source)))


class FrenchReading(unittest.TestCase):
    def test_review_phrases_and_distinct_readings_of_plus(self):
        for text, expected in (
            ("plus", "plˈyː."), ("plu", "plˈyː."), ("ne … plus", "nə plˈyː."),
            ("En plus", "ɑ̃ plˈys"), ("Plus utile", "plyz ytˈil"),
            ("à peine", "ˈa pˈɛn."), ("est parti", "ˈɛ paʁtˈi."),
            ("depuis que", "dəpyˈi kə."), ("un pain de campagne", "œ̃ pˈɛ̃ dˌə kɑ̃pˈaɲ."),
        ):
            self.assertEqual(render(text, "placeholder"), expected)

    def test_bookshop_context_and_standalone_readings(self):
        for text, original, expected in (
            ("suivre", "syˈivʁ", "syˈivʁ"),
            ("juin", "ʒyˈɛ̃", "ʒyˈɛ̃"),
            ("menthe", "mˈɛnð", "mˈɑ̃t"),
            ("Ils jouent ici.", "il ʒw isˈi.", "il ʒˈu isˈi."),
            ("Ils décident.", "il desidˈɑ̃.", "il desˈid."),
            ("Jeanne tient-elle à partir ?", "ʒˈan tjˈɛ̃ɛl a", "ʒˈan tjˈɛ̃tɛl a"),
            ("Se fier à lui", "sə- fjˈeʁ a", "sə- fjˈe a"),
            ("Il est fier.", "il ɛ fjˈeʁ.", "il ɛ fjˈeʁ."),
        ):
            self.assertEqual(render(text, original), expected)

    def test_meeting_corrections_keep_linking_z_before_the_vowel(self):
        for text, original, expected in (
            ("À trois heures, pas au parc mais à la gare.", "paz o pˈaʁk mɛz a", "pa zo pˈaʁk mɛ za"),
            ("À cinq heures, pas à la bibliothèque mais au marché.", "paz a la- bibliotˈɛk mɛz o", "pa za la- bibliotˈɛk mɛ zo"),
            ("Au parc, à deux heures, pas à trois.", "paz a tʁwˈa", "pa za tʁwˈa"),
            ("Pas à", "paz ˈa", "paz ˈa"),
        ):
            self.assertEqual(render(text, original), expected)


    def test_kite_pickup_keeps_deux_linked_but_drops_the_extra_z_in_questions(self):
        self.assertEqual(render("Tu passes où ?", "ty pˈasz ˈu?"), "ty pˈas ˈu?")
        text = "On a deux adresses différentes. Je vais où ?"
        self.assertEqual(render(text, "dˈøz adʁˈɛs difeʁˈɑ̃t. ʒə- vˈɛz ˈu?"),
                         "dˈøz adʁˈɛs difeʁˈɑ̃t. ʒə- vˈɛ ˈu?")
        self.assertEqual(render("Deux horaires", "dˈøz oʁˈɛʁ"), "dˈøz oʁˈɛʁ")
        for text, start, target in (
            ("Il pleut ! Rendez-vous au marché, à la même heure.", "o", "ˈo"),
            ("Le marché ferme. Rendez-vous à la boulangerie, à la même heure.", "a", "a")
        ):
            self.assertEqual(render(text, "ʁɑ̃dˈevuz " + start), "ʁɑ̃dˈevu " + target)
        text = "Mon train arrive plus tôt. À quatre heures, au même endroit."
        self.assertEqual(render(text, "tʁˈɛ̃ aʁˈiv"), "tʁˈɛ̃ː aʁˈiv")

    def test_the_last_s_in_nounours_is_already_spoken_before_est(self):
        for place in ("sur le banc", "sous le banc", "derrière l’arbre"):
            with self.subTest(place=place):
                for end in ("ʁz", "ʁ", "ʁs", "ʁsz"):
                    source = f"lə- nunˈu{end} ɛ"
                    self.assertEqual(render(f"Le nounours est {place}.", source), "lə- nunˈuʁs ɛ")
        self.assertEqual(render("Les arbres.", "lez ˈaʁbʁ"), "lez ˈaʁbʁ")

    def test_pierre_uses_the_time_and_amount_links_but_no_false_endings(self):
        cases = [
            ("Moi, c’est Lina. Tu parles anglais ?", "ty pˈaʁlz ɑ̃ɡlˈɛ?", "ty pˈaʁl ɑ̃ɡlˈɛ?"),
            ("Il est dix heures et demie. On avait rendez-vous à dix heures.",
             "ɔ̃n avˈɛ ʁɑ̃dˈevuz a dˈiz ˈœʁ", "ɔ̃n avˈɛ ʁɑ̃dˈevu a dˈiz ˈœʁ"),
            ("Un thé pour toi, alors. Moi, j’aimerais un café.", "ʒɛmʁˈɛz œ̃", "ʒɛmʁˈɛ œ̃"),
            ("Deux euros pour le thé et trois euros pour le café.", "tʁwˈaz øʁˈo", "tʁwˈaz øʁˈo"),
            ("Voilà, ça fait cinq euros en tout.", "øʁˈoz ɑ̃", "øʁˈo ɑ̃"),
            ("J’ai deux frères et une sœur.", "fʁˈɛʁz e yn", "fʁˈɛʁ e yn"),
            ("Ils nous attendent à la bibliothèque, c’est ça ?", "nuz atˈɑ̃dt a", "nuz atˈɑ̃d a"),
            ("Je vais au marché demain.", "vˈɛz o", "vˈɛ o"),
            ("Demain, je vais à la bibliothèque.", "vˈɛz a", "vˈɛ a")
        ]
        for text, source, expected in cases:
            with self.subTest(text=text):
                self.assertEqual(render(text, source), expected)

    def test_album_keeps_both_elisions_and_the_subject_link(self):
        for spelling in ["d’aujourd’hui", "d'aujourd'hui"]:
            self.assertEqual(render(spelling, "dˈɔːdʒədhjˌuːi"), "doʒuʁdyˈi")
        message = "Hier, on était au bord de la Seine. Je veux la photo d’aujourd’hui."
        self.assertEqual(render(message, "ɔ̃n etˈɛt o bˈɔʁ"), "ɔ̃n etˈɛ o bˈɔʁ")
        self.assertEqual(render(message, "fotˈo dˈɔːdʒədhjˌuːi."), "fotˈo doʒuʁdyˈi.")

    def test_readers_use_the_links_shown_on_the_page(self):
        self.assertEqual(render("Tu me manques aussi.", "ty mə- mˈɑ̃kz osˈi."), "ty mə- mˈɑ̃k osˈi.")
        self.assertEqual(render("Le voyage dure trois heures.", "tʁwˈaz ˈœʁ."), "tʁwˈaz ˈœʁ.")
        self.assertEqual(render("Triste mais heureux", "tʁˈist mɛz øʁˈø"), "tʁˈist mɛ øʁˈø")

    def test_full_passages_keep_their_own_readings(self):
        market = ("Aujourd'hui, c'est samedi. Je vais au marché. J'achète des pommes rouges. "
                  "J'achète aussi du fromage. Le fromage coûte cinq euros. Merci, au revoir !")
        trip = ("Je suis à la gare. Le train arrive bientôt. J'ai mon billet et ma valise. "
                "Le voyage dure deux heures. Je regarde par la fenêtre. Les champs sont verts et beaux.")
        cat = ("Minou est un chat très curieux. Il voit un papillon dans le jardin. Le papillon est bleu. "
               "Minou court après lui, mais il s'envole.")
        feelings = "Je suis triste parce que tu me manques. Mais je suis aussi heureux."
        letter = "Chère Marie,\n" + feelings + " Nous sommes amis pour la vie. J'espère te voir bientôt.\nTon ami, Pierre"
        self.assertEqual(render(cat, "mɛz il"), "mɛ il")
        self.assertEqual(render(market, "vˈɛz o"), "vˈɛ o")
        self.assertEqual(render(trip, "syˌiz a dˈøz ˈœʁ"), "syˌi a dˈøz ˈœʁ")
        self.assertEqual(render(feelings, "syˌiz osˌiʲ"), "syˌi osˌiʲ")
        self.assertEqual(render(letter, "sɔmz amˈi tɔ̃n amˈi"), "sɔm amˈi tɔ̃n amˈi")

    def test_travel_guest_can_ask_first_or_last(self):
        for text in [
            "J’ai déjà mon VTT. Tu peux me réserver un billet de TGV ?",
            "Tu peux me réserver un billet de TGV ? J’ai déjà mon VTT.",
        ]:
            self.assertEqual(render(text, "mɔ̃ vˌetˌetˈe."), "mɔ̃ vˈe tˈe tˈe.")
            self.assertEqual(render(text, "də- tˌeʒˌevˈe?"), "də- tˈe ʒˈe vˈe?")

    def test_comparison_words_in_isolation(self):
        self.assertEqual(render("parking", "pˈɑːkɪŋ"), "paʁkˈiŋ")
        self.assertEqual(render("SVP", "silvuːplˈɛ"), "ˈɛs vˈe pˈe.")
        self.assertEqual(render("VTT", "vˌetˌetˈe"), "vˈe tˈe tˈe.")
        self.assertEqual(render("LGV", "ˌɛlʒˌevˈe"), "ˈɛl ʒˈe vˈe.")
        self.assertEqual(render("SMS", "ˌɛsˌɛmˈɛs"), "ˈɛs ˈɛm ˈɛs.")
        self.assertEqual(render("GPS", "ʒˌepˌeˈɛs"), "ʒˈe pˈe ˈɛs.")
        self.assertEqual(render("S’il vous plaît.", "silvuːplˈɛ."), "silvuːplˈɛ.")

    def test_rehearsal_keeps_only_the_pronoun_link(self):
        self.assertEqual(render("Elles arrivent à midi.", "ɛlz aʁˈivt a midˈi."), "ɛlz aʁˈiv a midˈi.")
        self.assertEqual(render("Elles arrivent", "ɛlz aʁˈiv"), "ɛlz aʁˈiv")
        self.assertEqual(render("Elle arrive à midi.", "ɛl aʁˈiv a midˈi."), "ɛl aʁˈiv a midˈi.")

    def test_two_beats_for_dehors_and_the_stop_in_attendent(self):
        self.assertEqual(render("dehors", "dəˈɔʁ"), "də- ˈɔʁ.")
        self.assertEqual(render("attendent", "atˈɑ̃d"), "atˈɑ̃d.")
        self.assertEqual(render("Elle attend dehors.", ""), "ɛl atˈɑ̃ də- ˈɔʁ.")
        self.assertEqual(render("Elles attendent dehors.", ""), "ɛlz atˈɑ̃d də- ˈɔʁ.")

    def test_isolated_word_matches_the_sense_in_the_guide(self):
        self.assertEqual(render("ferment", "fɛʁmˈɑ̃"), "fˈɛʁm")
        self.assertEqual(render("couvent", "kˈuv"), "kuvˈɑ̃")
        self.assertEqual(render("dessinent", "dɛsˈin"), "desˈin")
        self.assertEqual(render("paysage", "pɛizˈaʒ"), "peizˈaʒ")
        self.assertEqual(render("un ferment", "œ̃ fɛʁmˈɑ̃"), "œ̃ fɛʁmˈɑ̃")

    def test_end_of_a_request(self):
        self.assertEqual(render("S’il te plaît", "sil tə- plˈɛ"), "sil tə- plˈɛ.")
        self.assertEqual(render("Du maïs, mais sans sel.", "dy maˈis, mɛ sɑ̃ sˈɛl."), "dy maˈis, mɛ sɑ̃ sˈɛl.")

    def test_a_time_with_two_different_boundaries(self):
        actual = render("Trois heures et demie.", "tʁwˈaz ˈœʁz e dəmˈi.")
        self.assertEqual(actual, "tʁwˈaz ˈœʁ e dəmˈi.")
        self.assertEqual(render("Cinq heures et quart.", "sˈɛ̃k ˈœʁz e kˈaʁ."), "sˈɛ̃k ˈœʁ e kˈaʁ.")

    def test_remove_an_inserted_link_before_et(self):
        for word, sound in [
            ("cafés", "kafˈe"), ("annexes", "anˈɛks"), ("heures", "ˈœʁ"),
            ("jours", "ʒˈuʁ"), ("conscients", "kɔ̃sjˈɑ̃"), ("salaires", "salˈɛʁ"),
            ("mots", "mˈo"), ("minutes", "minˈyt"), ("chiffres", "ʃˈifʁ"),
            ("fois", "fwˈa"), ("carottes", "kaʁˈɔt"), ("Bordeaux", "bɔʁdˈo"),
            ("couleurs", "kulˈœʁ"), ("fruits", "fʁyˈi"), ("crémeux", "kʁemˈø"),
            ("degrés", "dəɡʁˈe"), ("verts", "vˈɛʁ"), ("pommes", "pˈɔm")
        ]:
            with self.subTest(word):
                self.assertEqual(render(word+" et",sound+"z e"),sound+" e")
        self.assertEqual(render("lait et","lˈɛt e"),"lˈɛ e")
        self.assertEqual(render("arrivent et","aʁˈivt e"),"aʁˈiv e")

    def test_short_clips_with_a_stressed_last_word(self):
        self.assertEqual(render("Heures et", "ˈœʁz ˈe"), "ˈœʁ ˈe")
        self.assertEqual(render("Lait et", "lˈɛt ˈe"), "lˈɛ ˈe")
        self.assertEqual(render("Sans y", "sɑ̃ iɡʁˈɛk"), "sɑ̃z ˈi")

    def test_keep_the_lexical_consonant(self):
        for word, ending in [("française", "fʁɑ̃sˈɛz"), ("baguette", "baɡˈɛt"),
                             ("suite", "syˈit"), ("Alex", "alˈɛks"), ("distance", "distˈɑ̃s")]:
            self.assertEqual(render(word+" et",ending+" e"),ending+" e")

    def test_reading_depends_on_the_words_and_the_boundary(self):
        self.assertEqual(render("lait entier", "lˈɛt ɑ̃tjˈe"), "lˈɛt ɑ̃tjˈe")
        self.assertEqual(render("les heures et", "le-z ˈœʁ e"), "le-z ˈœʁ e")
        self.assertEqual(render("pommes et", "pˈɔmz etˈe"), "pˈɔmz etˈe")
        self.assertEqual(render("le thé", "lə- tˈe"), "lə- tˈe")

    def test_a_possessive_links_in_the_sentence_and_the_short_form(self):
        for source in ["sˈɔ̃ ɛ̃tɑ̃sjˈɔ̃.", "sɔ̃n ɛ̃tɑ̃sjˈɔ̃."]:
            self.assertEqual(render("Son intention.", source).replace("ˈ",""),"sɔ̃n ɛ̃tɑ̃sjɔ̃.")
        self.assertEqual(render("Son récit","sˈɔ̃ ʁesˈi"),"sˈɔ̃ ʁesˈi")

    def test_no_extra_links_after_a_subject_or_a_conjugated_verb(self):
        self.assertEqual(render("Les autorisations arrivent et", "le-z otoʁizasjˈɔ̃z aʁˈivt e"),"le-z otoʁizasjˈɔ̃ aʁˈiv e")
        self.assertEqual(render("Tu arrives à", "ty aʁˈivz a"),"ty aʁˈiv a")
        self.assertEqual(render("Tu tiens à", "ty tjˈɛ̃z a"),"ty tjˈɛ̃ a")

    def test_conversational_tu_before_vowels(self):
        self.assertEqual(render("Tu pars à midi.", "ty paʁz a midˈi."), "ty paʁ a midˈi.")
        self.assertEqual(render("Tu organises un dîner.", "ty ɔʁɡanˈizz œ̃"), "ty ɔʁɡanˈizz œ̃")
        self.assertEqual(render("Tu trouves un oiseau.", "ty tʁˈuvz œ̃n wazˈo."), "ty tʁˈuv œ̃n wazˈo.")
        self.assertEqual(render("Tu as un billet.", "ty az œ̃ bijˈɛ."), "tˌy ˈa œ̃ bijˈɛ.")
        self.assertEqual(render("Tu vas au marché.", "ty vˈaz o maʁʃˈe."), "ty vˈa o maʁʃˈe.")
        self.assertEqual(render("Tu poses un livre.", "ty pˈoz œ̃ lˈivʁ."), "ty pˈoz œ̃ lˈivʁ.")

    def test_voucher_and_two_adjacent_vowels(self):
        self.assertEqual(render("Le bon est valable", "lə- bˈɔ̃n ɛ valˈabl"), "lə- bˈɔ̃ ˈɛ valˈabl")
        self.assertEqual(render("Bon appétit", "bˈɔn apetˈi"), "bˈɔn apetˈi")
        self.assertEqual(render("Tu lis un mot.", "ty lˈiʲ œ̃ mˈo."), "ty lˈi ˈœ̃ mˈo.")
        self.assertEqual(render("Explorer les fruits et légumes", "fʁyˈiz e leɡˈym"), "fʁyˈi ˈe leɡˈym")

    def test_retain_previously_reviewed_readings(self):
        self.assertEqual(render("Nous mangeons à huit heures. Tu manges ici aussi ?", "mɑ̃ʒˈɔ̃z a"),"mɑ̃ʒˈɔ̃ a")
        self.assertEqual(render("Pont et", "pˈɔ̃t e la-"),"pˈɔ̃ e la-")
        self.assertEqual(render("Il convainc.", "il kɔ̃vˈɛ̃k."),"il kɔ̃vˈɛ̃.")
        self.assertEqual(render("Il faut convaincre.", "il fo kɔ̃vˈɛ̃kʁ."),"il fo kɔ̃vˈɛ̃kʁ.")
