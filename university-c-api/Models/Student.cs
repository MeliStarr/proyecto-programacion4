namespace university_c_api.Models;

public class Student
{
    public int Id { get; set; }

    public string CodigoAluno { get; set; } = string.Empty;

    public string NumeroDocumento { get; set; } = string.Empty;

    public string Nome { get; set; } = string.Empty;

    public string Sobrenome { get; set; } = string.Empty;

    public string Curso { get; set; } = string.Empty;

    public int NivelAcademico { get; set; }

    public decimal Media { get; set; }

    public bool SituacaoAcademica { get; set; }
}