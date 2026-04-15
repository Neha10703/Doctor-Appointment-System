@Service
public class ScheduleService {

    @Autowired
    private DoctorRepository doctorRepository;

    public Doctor updateAvailability(Long doctorId, List<String> availability) {
        Doctor doctor = doctorRepository.findById(doctorId)
            .orElseThrow(() -> new RuntimeException("Doctor not found"));
        doctor.setAvailability(availability);
        return doctorRepository.save(doctor);
    }

    public List<String> getAvailableSlots(Long doctorId, String date) {
        Doctor doctor = getDoctorById(doctorId);
        List<String> allSlots = doctor.getAvailability();
        
        // Filter out booked slots for the specific date
        List<Appointment> bookedAppointments = appointmentRepository
            .findByDoctorIdAndDate(doctorId, LocalDate.parse(date));
        
        List<String> bookedTimes = bookedAppointments.stream()
            .map(apt -> apt.getAppointmentTime().toString())
            .collect(Collectors.toList());
        
        return allSlots.stream()
            .filter(slot -> !bookedTimes.contains(slot))
            .collect(Collectors.toList());
    }

    public boolean isSlotAvailable(Long doctorId, String date, String time) {
        List<String> availableSlots = getAvailableSlots(doctorId, date);
        return availableSlots.contains(time);
    }
}