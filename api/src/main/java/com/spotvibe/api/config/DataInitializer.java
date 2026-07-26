package com.spotvibe.api.config;

import com.spotvibe.api.dto.RegisterRequest;
import com.spotvibe.api.dto.SpotRequest;
import com.spotvibe.api.repository.SpotRepository;
import com.spotvibe.api.repository.UserRepository;
import com.spotvibe.api.service.AuthService;
import com.spotvibe.api.service.SpotService;
import java.math.BigDecimal;
import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initializeData(SpotRepository spotRepository, SpotService spotService,
                                     UserRepository userRepository, AuthService authService) {
        return args -> {
            if (userRepository.findByEmail("test@spotvibe.com").isEmpty()) {
                authService.register(new RegisterRequest(
                        "testuser", "test@spotvibe.com", "password123", true, true));
            }

            if (spotRepository.count() == 0) {
                initialSpots().forEach(spotService::create);
            }
        };
    }

    private List<SpotRequest> initialSpots() {
        return List.of(
                spot("Jezioro Tarnobrzeskie - Punkt Widokowy",
                        "Szeroka panorama jeziora i spokojne miejsce na zachód słońca.",
                        "Punkt Widokowy", "ul. Żeglarska 1", "Tarnobrzeg", "50.5646580", "21.6724840",
                        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80", 4.8),
                spot("Park Dzikowski",
                        "Zielony park z alejkami, starymi drzewami i miejscem na spokojny spacer.",
                        "Spacer & Historia", "ul. Sandomierska 27", "Tarnobrzeg", "50.5782320", "21.6824310",
                        "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=80", 4.7),
                spot("Bulwary Nadwiślańskie",
                        "Nadrzeczna trasa idealna na rower, spacer i chwilę odpoczynku nad Wisłą.",
                        "Natura & Chill", "ul. Wisłostrada", "Tarnobrzeg", "50.5734480", "21.6751200",
                        "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=1200&q=80", 4.6),
                spot("Rynek Starego Miasta",
                        "Zabytkowy rynek otoczony kamienicami, świetny punkt na rozpoczęcie zwiedzania.",
                        "Spacer & Historia", "Rynek 1", "Sandomierz", "50.6827030", "21.7489900",
                        "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1200&q=80", 4.9),
                spot("Wąwóz Królowej Jadwigi",
                        "Malowniczy lessowy wąwóz z naturalnymi ścianami i cienistą trasą.",
                        "Natura & Chill", "ul. Staromiejska", "Sandomierz", "50.6793560", "21.7592240",
                        "https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200&q=80", 4.8),
                spot("Brama Opatowska",
                        "Historyczna brama z tarasem, z którego rozciąga się widok na miasto i okolicę.",
                        "Punkt Widokowy", "ul. Opatowska 12", "Sandomierz", "50.6815700", "21.7485780",
                        "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&q=80", 4.7),
                spot("Park Miejski w Stalowej Woli",
                        "Duży park z alejkami i zielenią, dobry na poranny spacer lub piknik.",
                        "Natura & Chill", "ul. Hutnicza 15", "Stalowa Wola", "50.5758900", "22.0546240",
                        "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&q=80", 4.5),
                spot("Muzeum Regionalne",
                        "Miejsce przybliżające historię Centralnego Okręgu Przemysłowego i miasta.",
                        "Spacer & Historia", "ul. Sandomierska 1", "Stalowa Wola", "50.5748640", "22.0540090",
                        "https://images.unsplash.com/photo-1564399579883-451a5d44ec08?w=1200&q=80", 4.6),
                spot("Kawiarnia pod Ratuszem",
                        "Kameralna kawa, domowe ciasta i spokojny stolik z widokiem na rynek.",
                        "Kawiarnie & Jedzenie", "Rynek 8", "Klimontów", "50.6556830", "21.4513510",
                        "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1200&q=80", 4.7),
                spot("Wzgórze Zamkowe",
                        "Ciche wzgórze z widokiem na okoliczne pola i zabytkową część Klimontowa.",
                        "Punkt Widokowy", "ul. Kościelna 3", "Klimontów", "50.6562710", "21.4500250",
                        "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1200&q=80", 4.6)
        );
    }

    private SpotRequest spot(String name, String description, String category, String address, String city,
                             String latitude, String longitude, String imageUrl, double rating) {
        return new SpotRequest(name, description, category, address, city,
                new BigDecimal(latitude), new BigDecimal(longitude), imageUrl, rating);
    }
}
