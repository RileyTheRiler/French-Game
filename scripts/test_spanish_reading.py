"""Regression cases for the Spanish renderer. No audio model is required."""
import unittest

from scripts.spanish_reading import spanish_reading


class SpanishReading(unittest.TestCase):
    def assertReading(self, text, source, expected, long=False):
        actual, carrier = spanish_reading(text, list(source), primary=True)
        self.assertEqual("".join(actual), expected)
        self.assertEqual(carrier, long)

    def test_market_words(self):
        self.assertReading("bilingüe", "bˌiliŋɡˈue", "bilˈiŋɡwe.", True)
        self.assertReading("la guitarra", "la ɣitˈara", "la ɡitˈara.", True)
        self.assertReading("pingüino", "pˌiŋɡuˈino", "pˌiŋɡuˈino")

    def test_y_at_the_end_of_a_short_clip(self):
        for word, source in [
            ("hoy", "ˈoɪ"), ("voy", "bˈoɪ"), ("soy", "sˈoɪ"), ("doy", "dˈoɪ"),
            ("Estoy", "estˈoɪ"), ("muy", "mˈuj"), ("El tiempo de hoy", "el tjˈempo ðe ˈoɪ")
        ]:
            self.assertReading(word, source, source+"?", True)
        self.assertReading("ley", "lˈeɪ", "lˈei.", True)
        self.assertReading("La ley", "la lˈeɪ", "la lˈei.", True)
        self.assertReading("Voy al parque.", "bˈoɪ al pˈaɾke.", "bˈoɪ al pˈaɾke.")
        self.assertReading("¿Qué le doy?", "kˈe le ðˈoɪ?", "kˈe le ðˈoɪ?")
        self.assertReading("pay", "pˈaɪ", "pˈaɪ")
        self.assertEqual(spanish_reading("soy", list("sˈoɪ"), primary=False), (list("sˈoɪ"), False))

    def test_a_tap_and_a_trill(self):
        self.assertReading("coro", "kˈoɾo", "kˈoɾo.", True)
        self.assertReading("corro", "kˈoro", "kˈorro.", True)
        self.assertReading("La palabra es corro.", "la palˈaβɾa ˈes kˈoro.", "la palˈaβɾa ˈes kˈorro.")
        self.assertReading("Corro porque llueve.", "kˈoro pˌoɾke ʝuˈeβe.", "kˈorro pˌoɾke ʝuˈeβe.")
        self.assertReading("gira", "xˈiɾa", "xxˈiɾa.", True)
        self.assertReading("giro", "xˈiɾo", "xxˈiɾo.", True)
        self.assertReading("¿Dónde giro?", "dˈonde xˈiɾo?", "dˈonde xˈiɾo?", False)
        self.assertReading("Gira a la izquierda.", "xˈiɾa a la iskjˈeɾða.", "xˈiɾa a la iskjˈeɾða.")
        for text, source in [("corro", "kˈoro"), ("gira", "xˈiɾa"), ("giro", "xˈiɾo")]:
            self.assertEqual(spanish_reading(text, list(source), primary=False), (list(source), False))

    def test_two_vowels_after_stressed_i(self):
        for text, source, expected in [
            ("día", "dˈiʲa", "dˈia."),
            ("Desafío", "dˌesafˈiʲo", "dˌesafˈio."),
            ("sonríe", "sonrˈiʲe", "sonrˈie."),
            ("policía", "pˌolisˈiʲa", "pˌolisˈia."),
        ]:
            with self.subTest(word=text):
                self.assertReading(text, source, expected, True)

    def test_a_glide_has_different_timing(self):
        for text, source, expected in [
            ("barrio", "bˈariʲo", "bˈaɾrjo."),
            ("cliente", "kliʲˈɛnte", "klljˈɛnte."),
            ("riesgo", "riʲˈesɣo", "ɾrjˈesɣo."),
            ("vidrio", "bˈiðɾiʲo", "bˈiðɾio."),
            ("abrieron", "ˌaβɾiʲˈeɾon", "ˌaβɾjˈeɾon."),
        ]:
            with self.subTest(word=text):
                self.assertReading(text, source, expected, True)

    def test_connected_speech_keeps_word_boundaries_and_sentence_endings(self):
        self.assertReading("mi amiga", "miʲ amˈiɣa", "mi amˈiɣa")
        self.assertReading("Aprendí a delegar.", "ˌapɾendˈiʲ a ðˌeleɣˈaɾ.", "ˌapɾendˈi a ðˌeleɣˈaɾ.")
        self.assertReading("el barrio y el río", "el βˈariʲo iʲ el rˈiʲo", "el βˈaɾrjo i el rˈio")
        self.assertReading("¡Buenos días!", "bwˈenos dˈiʲas!", "bwˈenos dˈias!")
        self.assertReading("Todavía es de día.", "tˌoðaβˈiʲa es ðe ðˈiʲa.", "tˌoðaβˈia es ðe ðˈia.")

    def test_primary_voice_no_intrusive_stop_between_words(self):
        for text, source, expected in [
            ("¡Mi osito!", "miʲ osˈito!", "mi osˈito!"),
            ("¡Aquí está!", "akˈiʲ estˈa!", "akˈi estˈa!"),
            ("Y este es mi hermano.", "iʲ ˈeste ˈes miʲ eɾmˈano.", "i ˈeste ˈes mi eɾmˈano."),
        ]:
            with self.subTest(line=text):
                self.assertReading(text, source, expected)
                self.assertEqual(spanish_reading(text, list(source), primary=False), (list(source), False))

    def test_timing_adjustments_are_local_to_the_word_and_speaker(self):
        self.assertReading("Una manzana y un bolillo, por favor.",
                           "ˈuna mansˈana iʲ ˈum bolˈijjo, poɾ faβˈoɾ.",
                           "ˈuna mansˈana i ˈum bolˈijjo, poɾ faβˈoɾ.", True)
        self.assertReading("doctor", "doktˈoɾ", "dokktˈoɾ.", True)
        self.assertReading("la doctora", "la ðoktˈoɾa", "la ðoktˈoɾa")
        self.assertReading("una litote", "ˈuna litˈote", "ˈuna litˈote")
        self.assertReading("río", "rˈiʲo", "ɾrˈio.", True)
        for word, source in [("río", "rˈiʲo"), ("doctor", "doktˈoɾ"), ("barrio", "bˈariʲo")]:
            self.assertEqual(spanish_reading(word, list(source), primary=False), (list(source), False))

    def test_existing_readings_are_unchanged(self):
        self.assertReading("viaje", "bjˈaxe", "bjˈaxe")
        self.assertReading("Oaxaca", "ˌoaksˈaka", "ˌoaxˈaka")
        self.assertReading("marketing", "maɾkˈetiŋ", "mˈaɾketiŋ")
