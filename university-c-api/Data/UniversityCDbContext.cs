using Microsoft.EntityFrameworkCore;
using university_c_api.Models;

namespace university_c_api.Data;

public class UniversityCDbContext : DbContext
{
    public UniversityCDbContext(DbContextOptions<UniversityCDbContext> options)
        : base(options)
    {
    }

    public DbSet<Student> Students { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Student>()
            .Property(s => s.Media)
            .HasPrecision(5, 2);
    }
}